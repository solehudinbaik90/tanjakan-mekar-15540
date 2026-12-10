import { google } from '@ai-sdk/google';
import { convertToModelMessages, streamText } from 'ai';
import { systemPrompt } from './_konteks.js';

// Endpoint serverless (Vercel: /api/chat). Kunci API TIDAK pernah dikirim ke browser.
// Set GOOGLE_GENERATIVE_AI_API_KEY di Environment Variables (lokal: file .env).
export const maxDuration = 30;

const MAKS_PESAN = 12;
const MAKS_KARAKTER = 1000;

const json = (obj, status) =>
  new Response(JSON.stringify(obj), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

export async function POST(req) {
  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
    return json({ error: 'GOOGLE_GENERATIVE_AI_API_KEY belum diatur di server.' }, 503);
  }

  let body;
  try { body = await req.json(); } catch { return json({ error: 'Permintaan tidak valid.' }, 400); }
  const masuk = Array.isArray(body?.messages) ? body.messages : null;
  if (!masuk || masuk.length === 0) return json({ error: 'Pesan kosong.' }, 400);

  // Batasi riwayat & panjang teks (hemat biaya + cegah penyalahgunaan); hanya bagian teks yang diteruskan.
  const messages = masuk
    .filter((m) => m && (m.role === 'user' || m.role === 'assistant'))
    .slice(-MAKS_PESAN)
    .map((m) => ({
      id: m.id,
      role: m.role,
      parts: (m.parts || [])
        .filter((p) => p?.type === 'text' && typeof p.text === 'string')
        .map((p) => ({ type: 'text', text: p.text.slice(0, MAKS_KARAKTER) })),
    }))
    .filter((m) => m.parts.length > 0);
  if (!messages.length || messages[messages.length - 1].role !== 'user') return json({ error: 'Pesan terakhir harus dari pengguna.' }, 400);

  const result = streamText({
    model: google(process.env.AI_MODEL || 'gemini-3.5-flash-lite'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    temperature: 0.3,
    maxOutputTokens: 700,
  });

  return result.toUIMessageStreamResponse({
    onError: (err) => {
      console.error('[api/chat]', err);
      return 'Maaf, layanan AI sedang gangguan.';
    },
  });
}

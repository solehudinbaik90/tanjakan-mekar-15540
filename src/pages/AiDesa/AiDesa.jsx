import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { DefaultChatTransport } from 'ai';
import { useChat } from '@ai-sdk/react';
import { site } from '@/data/site';
import { useDocumentMeta, useStyles } from '@/hooks';
import { formatChat } from '@/utils/formatChat';
import css from './AiDesa.css?inline';

const SAPAAN =
  'Halo! Saya AI Desa, asisten virtual pemerintah desa. Silakan tanya seputar layanan, persyaratan surat, jam pelayanan, atau informasi desa lainnya.';
const SARAN = [
  'Apa syarat membuat surat keterangan usaha?',
  'Jam berapa kantor desa buka?',
  'Siapa kepala desa saat ini?',
  'Bagaimana cara menyampaikan pengaduan?',
];
const KUNCI = 'ai_desa_riwayat_v2';
const STATUS = `online · ${site.nama}`;

const jam = (t) => {
  const d = t ? new Date(t) : new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
};
const teksPesan = (m) => (m.parts || []).filter((p) => p.type === 'text').map((p) => p.text).join('');

function muatRiwayat() {
  try {
    const r = JSON.parse(sessionStorage.getItem(KUNCI) || '{}');
    return { messages: Array.isArray(r.messages) ? r.messages : [], times: r.times || {} };
  } catch {
    return { messages: [], times: {} };
  }
}

/** Asisten Virtual Pemerintah Desa (Aidesa) — Vercel AI SDK (useChat) + Gemini lewat endpoint /api/chat. */
export default function AiDesa() {
  useStyles('page-AiDesa', css);
  useDocumentMeta(`Admin Desa - ${site.nama}`);
  const navigate = useNavigate();

  const awal = useMemo(muatRiwayat, []);
  const waktuSapaan = useMemo(() => awal.times.sapaan || Date.now(), [awal]);
  const [times, setTimes] = useState(awal.times);
  const [input, setInput] = useState('');
  const [menuBuka, setMenuBuka] = useState(false);
  const chatRef = useRef(null);
  const inputRef = useRef(null);
  const menuRef = useRef(null);

  const transport = useMemo(() => new DefaultChatTransport({ api: '/api/chat' }), []);
  const { messages, sendMessage, setMessages, regenerate, status, error } = useChat({ transport, messages: awal.messages });
  const sibuk = status === 'submitted' || status === 'streaming';
  const mengetik = status === 'submitted' || (status === 'streaming' && !teksPesan(messages[messages.length - 1] || {}));

  // catat waktu tiap pesan baru
  useEffect(() => {
    const baru = messages.filter((m) => !times[m.id]);
    if (baru.length) setTimes((t) => ({ ...t, ...Object.fromEntries(baru.map((m) => [m.id, Date.now()])) }));
  }, [messages, times]);

  // simpan riwayat sesi (30 pesan terakhir) setelah balasan selesai
  useEffect(() => {
    if (status !== 'ready') return;
    try { sessionStorage.setItem(KUNCI, JSON.stringify({ messages: messages.slice(-30), times })); } catch { /* penuh/dimatikan */ }
  }, [messages, times, status]);

  // gulir ke bawah saat ada pesan/ketikan baru
  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, mengetik, error]);

  // menu titik tiga: tutup bila klik di luar
  useEffect(() => {
    const tutup = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuBuka(false); };
    document.addEventListener('click', tutup);
    return () => document.removeEventListener('click', tutup);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(pointer:fine)').matches) inputRef.current?.focus();
  }, []);

  const tinggi = (el) => { el.style.height = 'auto'; el.style.height = `${Math.min(el.scrollHeight, 120)}px`; };

  const tanya = (teks) => {
    const t = String(teks || '').trim();
    if (!t || sibuk) return;
    sendMessage({ text: t });
    setInput('');
    if (inputRef.current) inputRef.current.style.height = 'auto';
  };

  const hapus = () => {
    setMessages([]);
    setTimes({});
    try { sessionStorage.removeItem(KUNCI); } catch { /* abaikan */ }
    setMenuBuka(false);
  };

  const kembali = (e) => {
    if (document.referrer && document.referrer.includes(window.location.host) && window.history.length > 1) {
      e.preventDefault();
      navigate(-1);
    }
  };

  let terakhir = 'model'; // sapaan = pesan model pertama
  const gelembung = (peran, key, isi, waktu, ekstra = {}) => {
    const ganti = terakhir !== peran;
    terakhir = peran;
    return (
      <div key={key} className={`b ${peran === 'user' ? 'out' : 'in'}${ganti ? ' ganti' : ''}`}>
        <div className={`bub${ekstra.galat ? ' galat' : ''}`}>
          {peran === 'user' ? (
            <div className="t">{isi}<span className="sp"></span></div>
          ) : (
            <div className="t" dangerouslySetInnerHTML={{ __html: formatChat(isi) }} />
          )}
          <span className="meta">
            {jam(waktu)}
            {peran === 'user' && <> <i className="fa-solid fa-check-double"></i></>}
          </span>
          {ekstra.ulang && <button type="button" className="ulang" onClick={ekstra.ulang}>Coba kirim ulang</button>}
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <div className="top">
        <Link to="/" aria-label="Kembali ke beranda" id="btnKembali" onClick={kembali}><i className="fa-solid fa-arrow-left"></i></Link>
        <div className="ava"><img src={site.logo} alt="" /></div>
        <div className="nm"><b>Admin Desa</b><small id="status">{sibuk ? 'sedang mengetik...' : STATUS}</small></div>
        <div ref={menuRef} style={{ display: 'contents' }}>
          <button type="button" id="btnMenu" aria-label="Menu" aria-haspopup="true" aria-expanded={menuBuka} onClick={(e) => { e.stopPropagation(); setMenuBuka((v) => !v); }}>
            <i className="fa-solid fa-ellipsis-vertical"></i>
          </button>
          <div className={`menu${menuBuka ? ' on' : ''}`} id="menu" role="menu">
            <button type="button" id="btnHapus" role="menuitem" onClick={hapus}><i className="fa-solid fa-trash-can"></i>Hapus percakapan</button>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" role="menuitem"><i className="fa-brands fa-whatsapp"></i>Chat WhatsApp Admin</a>
          </div>
        </div>
      </div>

      <div className="chat" id="chat" ref={chatRef} aria-live="polite">
        <div className="tgl"><span>Hari ini</span></div>
        <div className="info"><i className="fa-solid fa-lock"></i>Jawaban dibuat otomatis oleh AI dan bisa keliru; pastikan ke kantor desa untuk hal penting. Jangan membagikan NIK, nomor KK, password, atau data pribadi lainnya. Pertanyaan dicatat untuk meningkatkan layanan.</div>
        <div id="pesan">
          {gelembung('model', 'sapaan', SAPAAN, waktuSapaan)}
          {messages.map((m) => {
            const t = teksPesan(m);
            if (m.role === 'assistant' && !t) return null;
            return gelembung(m.role === 'user' ? 'user' : 'model', m.id, t, times[m.id]);
          })}
          {mengetik && (
            <div className={`b in${terakhir !== 'model' ? ' ganti' : ''}`} id="ketik">
              <div className="bub"><span className="ketik"><i></i><i></i><i></i></span></div>
            </div>
          )}
          {error && !sibuk && gelembung('model', 'galat', 'Maaf, asisten sedang tidak dapat menjawab. Silakan coba lagi sebentar lagi atau hubungi admin lewat WhatsApp.', Date.now(), { galat: true, ulang: () => regenerate() })}
        </div>
        {messages.length === 0 && (
          <div className="saran" id="saran">
            {SARAN.map((s) => <button type="button" key={s} onClick={() => tanya(s)}>{s}</button>)}
          </div>
        )}
      </div>

      <form className="kaki" id="form" autoComplete="off" onSubmit={(e) => { e.preventDefault(); tanya(input); }}>
        <div className="kotak">
          <i className="fa-regular fa-face-smile" aria-hidden="true"></i>
          <textarea
            id="masukan" ref={inputRef} rows={1} maxLength={1000} placeholder="Ketik pertanyaan" aria-label="Ketik pertanyaan" enterKeyHint="send"
            value={input}
            onChange={(e) => { setInput(e.target.value); tinggi(e.target); }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && window.matchMedia('(pointer:fine)').matches) { e.preventDefault(); tanya(input); }
            }}
          />
        </div>
        <button type="submit" className="kirim" id="kirim" aria-label="Kirim" disabled={sibuk || !input.trim()}><i className="fa-solid fa-paper-plane"></i></button>
      </form>
    </div>
  );
}

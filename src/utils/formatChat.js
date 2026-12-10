// Format aman balasan AI: teks di-escape dulu, baru **tebal**, *miring*, `kode`, daftar, judul, dan tautan http(s) diaktifkan.
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function inline(raw) {
  let s = esc(raw);
  s = s.replace(/\[([^\]]{1,120})\]\((https?:\/\/[^\s)]+)\)/gi, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>');
  return s
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<i>$2</i>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
}

export function formatChat(teks) {
  const baris = String(teks).replace(/\r/g, '').split('\n');
  let html = '';
  let daftar = null;
  let para = [];
  const tutupPara = () => { if (para.length) { html += `<p>${para.map(inline).join('<br>')}</p>`; para = []; } };
  const tutupDaftar = () => { if (daftar) { html += `</${daftar}>`; daftar = null; } };
  baris.forEach((b) => {
    const u = b.match(/^\s*[-*•]\s+(.*)$/);
    const o = b.match(/^\s*\d+[.)]\s+(.*)$/);
    const h = b.match(/^\s*#{1,4}\s+(.*)$/);
    if (u || o) {
      tutupPara();
      const jenis = u ? 'ul' : 'ol';
      if (daftar !== jenis) { tutupDaftar(); html += `<${jenis}>`; daftar = jenis; }
      html += `<li>${inline((u || o)[1])}</li>`;
    } else if (h) { tutupPara(); tutupDaftar(); html += `<p><b>${inline(h[1])}</b></p>`; }
    else if (!b.trim()) { tutupPara(); tutupDaftar(); }
    else { tutupDaftar(); para.push(b); }
  });
  tutupPara(); tutupDaftar();
  html = html || '<p></p>';
  // ruang selebar jam di akhir baris terakhir agar jam tidak menimpa teks
  return html.replace(/(<\/(?:p|li)>)(?![\s\S]*<\/(?:p|li)>)/, '<span class="sp"></span>$1');
}

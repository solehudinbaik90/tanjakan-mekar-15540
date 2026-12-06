// Tampilan hasil konversi otomatis dari bundle: ai_desa/index.html
export default function View() {
  return (
    <>
      <div className="app">
        <div className="top">
          <a href="/index.php" aria-label="Kembali ke beranda" id="btnKembali"><i className="fa-solid fa-arrow-left"></i></a>
          <div className="ava"><img src="/assets/img/logo_1794293495_24ff162b.png" alt="" /></div>
          <div className="nm"><b>Admin Desa</b><small id="status">online · DESA PEKUNCEN</small></div>
          <button type="button" id="btnMenu" aria-label="Menu" aria-haspopup="true"><i className="fa-solid fa-ellipsis-vertical"></i></button>
        </div>
        <div className="menu" id="menu" role="menu"><button type="button" id="btnHapus" role="menuitem"><i className="fa-solid fa-trash-can"></i>Hapus percakapan</button> <a href="https://wa.me/6287776668179" target="_blank" rel="noopener" role="menuitem"><i className="fa-brands fa-whatsapp"></i>Chat petugas desa (WhatsApp)</a> <a href="/index.php" role="menuitem"><i className="fa-solid fa-house"></i>Beranda website</a></div>
        <div className="chat" id="chat" aria-live="polite">
          <div className="tgl"><span>Hari ini</span></div>
          <div className="info"><i className="fa-solid fa-lock"></i>Jawaban dibuat otomatis oleh AI dan bisa keliru; pastikan ke kantor desa untuk hal penting. Jangan membagikan NIK, nomor KK, password, atau data pribadi lainnya. Pertanyaan dicatat untuk meningkatkan layanan.</div>
          <div id="pesan"></div>
          <div className="saran" id="saran"><button type="button">Apa syarat membuat surat keterangan usaha?</button><button type="button">Jam berapa kantor desa buka?</button><button type="button">Siapa kepala desa saat ini?</button><button type="button">Bagaimana cara mengajukan surat online?</button><button type="button">Bagaimana cara membuat laporan kejadian ke pihak desa?</button></div>
        </div>
        <form className="kaki" id="form" autoComplete="off">
          <div className="kotak"><i className="fa-regular fa-face-smile" aria-hidden="true"></i><textarea id="masukan" rows="1" maxLength="1000" placeholder="Ketik pertanyaan" aria-label="Ketik pertanyaan" enterKeyHint="send" /></div>
          <button type="submit" className="kirim" id="kirim" aria-label="Kirim" disabled><i className="fa-solid fa-paper-plane"></i></button>
        </form>
      </div>
    </>
  );
}

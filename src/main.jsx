import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import * as bootstrap from 'bootstrap'; // juga mengaktifkan data-bs-* (dropdown, collapse, modal) lewat delegasi event
import App from './App';
import { AuthProvider, SiteProvider, ThemeProvider, WargaProvider } from './context';
import difabelCss from './styles/vendor/difabel.css?inline';
import { addStyle, ORDER } from './utils/styleManager';

// CSS widget aksesibilitas dipasang permanen: elemen #bpDifabel dibuat skrip sekali saja dan menetap di <body>,
// jadi CSS-nya tidak boleh ikut dilepas saat pindah layout (kalau dilepas, widget muncul polos tanpa gaya).
addStyle('difabel', difabelCss, ORDER.global + 1);

// Skrip widget lama memakai objek global `bootstrap`.
window.bootstrap = bootstrap;

// Catatan: <StrictMode> sengaja tidak dipakai — skrip widget halaman memodifikasi DOM langsung
// dan tidak idempoten bila efek dijalankan dua kali pada mode pengembangan.
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <SiteProvider>
        <AuthProvider>
          <WargaProvider>
            <App />
          </WargaProvider>
        </AuthProvider>
      </SiteProvider>
    </ThemeProvider>
  </BrowserRouter>
);

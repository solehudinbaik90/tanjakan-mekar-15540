import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import * as bootstrap from 'bootstrap'; // juga mengaktifkan data-bs-* (dropdown, collapse, modal) lewat delegasi event
import App from './App';
import { SiteProvider, ThemeProvider } from './context';

// Skrip widget lama memakai objek global `bootstrap`.
window.bootstrap = bootstrap;

// Catatan: <StrictMode> sengaja tidak dipakai — skrip widget halaman memodifikasi DOM langsung
// dan tidak idempoten bila efek dijalankan dua kali pada mode pengembangan.
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <SiteProvider>
        <App />
      </SiteProvider>
    </ThemeProvider>
  </BrowserRouter>
);

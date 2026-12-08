import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import * as bootstrap from 'bootstrap';
import App from './App';
import { SiteProvider, ThemeProvider } from './context';
import difabelCss from './styles/vendor/difabel.css?inline';
import { addStyle, ORDER } from './utils/styleManager';

// CSS widget aksesibilitas dipasang permanen
addStyle('difabel', difabelCss, ORDER.global + 1);

// Skrip widget lama memakai objek global `bootstrap`.
window.bootstrap = bootstrap;

// Catatan: <StrictMode> sengaja tidak dipakai — skrip widget halaman memodifikasi DOM langsung
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ThemeProvider>
      <SiteProvider>
        <App />
      </SiteProvider>
    </ThemeProvider>
  </BrowserRouter>
);

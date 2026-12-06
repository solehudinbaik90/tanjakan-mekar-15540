import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { actionRoutes } from '@/data/actionRoutes';
import { submitForm, formKind } from '@/services/formService';
import { showToast } from '@/utils/toast';

/**
 * Formulir pada halaman asli mengirim ke file PHP. Di SPA:
 *  - GET (filter/pencarian) -> pindah ke rute React yang sama dengan query string baru,
 *  - POST (komentar, login, survei, verifikasi) -> diteruskan ke services/formService (API atau mode demo).
 */
export function useFormInterceptor() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onSubmit = (e) => {
      const form = e.target;
      if (!(form instanceof HTMLFormElement) || form.hasAttribute('data-native')) return;
      const method = (form.getAttribute('method') || 'get').toLowerCase();
      const action = form.getAttribute('action') || '';
      const data = new FormData(form);

      if (method === 'get') {
        e.preventDefault();
        const params = new URLSearchParams();
        data.forEach((v, k) => {
          if (typeof v === 'string' && v.trim() !== '') params.append(k, v);
        });
        const base = actionRoutes[action.split('?')[0]] || location.pathname;
        const qs = params.toString();
        navigate(qs ? `${base}?${qs}` : base);
        return;
      }

      e.preventDefault();
      const payload = {};
      data.forEach((v, k) => {
        if (typeof v === 'string' && k !== 'csrf_token') payload[k] = v;
      });
      submitForm(formKind(form), payload)
        .then((res) => showToast(res.message, res.ok ? 'success' : 'warning'))
        .catch(() => showToast('Gagal mengirim formulir. Coba lagi nanti.', 'danger'));
    };
    document.addEventListener('submit', onSubmit, true);
    return () => document.removeEventListener('submit', onSubmit, true);
  }, [navigate, location.pathname]);
}

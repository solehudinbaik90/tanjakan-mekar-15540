import { useEffect } from 'react';

/** Judul & deskripsi dokumen per halaman. */
export function useDocumentMeta(title, description) {
  useEffect(() => {
    if (title) document.title = title.replace(/&amp;/g, '&');
    if (description !== undefined) {
      let m = document.querySelector('meta[name="description"]');
      if (!m) {
        m = document.createElement('meta');
        m.name = 'description';
        document.head.appendChild(m);
      }
      if (description) m.setAttribute('content', description);
    }
  }, [title, description]);
}

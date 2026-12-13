import { useEffect, useLayoutEffect, useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import bootstrapCss from 'bootstrap/dist/css/bootstrap.min.css?inline';
import adminCss from '@/styles/admin.css?inline';
import { Header, Sidebar, menuAdmin } from '@/components/admin';
import { Alert, Button, SupabaseBanner, Spinner } from '@/components/common';
import { useAuth } from '@/context';
import { useDocumentMeta, useStyles } from '@/hooks';
import { isSupabaseConfigured } from '@/lib/supabase';
import { dashboardService } from '@/services';
import { ORDER } from '@/utils/styleManager';

/** Kerangka dashboard petugas + pengecekan login (sesi Supabase) dan peran (tabel profiles). */
export default function AdminLayout() {
  const { session, profile, loading, signOut } = useAuth();
  const location = useLocation();
  const [menuBuka, setMenuBuka] = useState(false);
  const [angka, setAngka] = useState({});

  useStyles('bootstrap', bootstrapCss, ORDER.bootstrap);
  useStyles('admin', adminCss, ORDER.page);
  useDocumentMeta('Panel Petugas — Desa');

  // widget Difabel milik situs warga disembunyikan di panel petugas (lihat App.css)
  useLayoutEffect(() => { document.body.classList.add('bare-page'); return () => document.body.classList.remove('bare-page'); }, []);
  useEffect(() => { setMenuBuka(false); }, [location.pathname]);
  useEffect(() => {
    if (!profile) return;
    dashboardService.ringkasan().then((r) => setAngka(r || {})).catch(() => {});
  }, [profile, location.pathname]);

  if (!isSupabaseConfigured) return <div className="container py-5"><SupabaseBanner /></div>;
  if (loading) return <Spinner className="vh-100" label="Memeriksa sesi…" />;
  if (!session) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  if (!profile) {
    return (
      <div className="container py-5" style={{ maxWidth: 560 }}>
        <Alert type="danger">
          Akun ini belum terdaftar sebagai petugas (atau dinonaktifkan). Minta admin menambahkan akun Anda ke tabel <code>profiles</code>.
        </Alert>
        <Button variant="outline-secondary" onClick={signOut}>Keluar</Button>
      </div>
    );
  }

  const judul = menuAdmin.find((m) => (m.end ? location.pathname === m.to : location.pathname.startsWith(m.to)))?.label || 'Panel Petugas';
  return (
    <div className="adm-shell">
      <Sidebar buka={menuBuka} onTutup={() => setMenuBuka(false)} angka={angka} />
      {menuBuka && <div className="adm-latar" onClick={() => setMenuBuka(false)}></div>}
      <div className="adm-main">
        <Header judul={judul} onMenu={() => setMenuBuka(true)} />
        <main className="adm-content"><Outlet /></main>
      </div>
    </div>
  );
}

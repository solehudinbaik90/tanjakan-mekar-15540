import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { pages } from '@/pages';
import { AdminLayout, BareLayout, PublicLayout } from '@/layouts';
import { ErrorBoundary, NotFound, PageLoader } from '@/components/common';
import { useScrollToTop } from '@/hooks';
import * as Publik from '@/pages/public';
import * as Admin from '@/pages/admin';
import './App.css';

// Rute yang kini dilayani halaman React berbasis Supabase (pages/public); versi cuplikan statisnya dilewati di sini.
const DIGANTI = new Set([
  '/',
  '/pendaftaran',
  '/cek-surat',
  '/pengaduan',
  '/survey-skm',
  '/lapak',
  '/lapak/daftar',
  '/layanan-mandiri',
  '/login',
  '/admin/login',
]);

export default function App() {
  useScrollToTop();
  const lain = pages.filter((p) => !DIGANTI.has(p.path));
  const dengan = (layout) => lain.filter((p) => p.layout === layout);

  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* ===== Publik (warga) ===== */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<Publik.Beranda />} />
            <Route path="/pendaftaran" element={<Publik.Pendaftaran />} />
            <Route path="/cek-surat" element={<Publik.CekSurat />} />
            <Route path="/pengaduan" element={<Publik.Pengaduan />} />
            <Route path="/survey-skm" element={<Publik.SurveyKepuasan />} />
            <Route path="/lapak" element={<Publik.Lapak />} />
            <Route path="/layanan-mandiri" element={<Publik.LayananMandiri />} />
            <Route path="/lapak/daftar" element={<Publik.PendaftaranLapak />} />
            {dengan('main').map(({ path, Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
          </Route>

          {/* ===== Halaman mandiri tanpa kerangka portal (login warga, AI Desa, antikorupsi) + login petugas ===== */}
          <Route element={<BareLayout />}>
            {dengan('bare').map(({ path, Component }) => (
              <Route key={path} path={path} element={<Component />} />
            ))}
            <Route path="/login" element={<Publik.LoginPortal />} />
            <Route path="/admin/login" element={<Admin.Login />} />
          </Route>

          {/* ===== Admin (wajib login petugas) ===== */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Admin.Dashboard />} />
            <Route path="surat" element={<Admin.KelolaSurat />} />
            <Route path="aduan" element={<Admin.KelolaAduan />} />
            <Route path="pendaftaran" element={<Admin.KelolaPendaftaran />} />
            <Route path="penduduk" element={<Admin.KelolaPenduduk />} />
            <Route path="survey" element={<Admin.KelolaSurvey />} />
            <Route path="lapak" element={<Admin.KelolaLapak />} />
          </Route>

          {/* ===== 404 Not Found (wajib paling bawah) ===== */}
          <Route element={<PublicLayout />}>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

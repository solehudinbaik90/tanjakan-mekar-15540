import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import bootstrapCss from 'bootstrap/dist/css/bootstrap.min.css?inline';
import globalCss from '@/styles/global.css?inline';
import { useContentProtection, useStyles } from '@/hooks';
import { loadScript } from '@/utils/loadAssets';
import { ORDER } from '@/utils/styleManager';
import Preloader from '@/components/public/Preloader';
import Topbar from '@/components/public/Topbar';
import Navbar from '@/components/public/Navbar';
import Footer from '@/components/public/Footer';
import MobileBottomNav from '@/components/public/MobileBottomNav';
import FloatingWidgets from '@/components/public/FloatingWidgets';

/** Kerangka halaman publik: top bar, navbar, isi halaman, footer, navigasi bawah, tombol melayang. */
export default function PublicLayout() {
  useStyles('bootstrap', bootstrapCss, ORDER.bootstrap);
  useStyles('global', globalCss, ORDER.global);
  useContentProtection();
  useEffect(() => { loadScript('/assets/js/difabel_cdio7b.js').catch(() => {}); }, []); // panel aksesibilitas

  return (
    <>
      <Preloader />
      <Topbar />
      <Navbar />
      <Outlet />
      <Footer />
      <MobileBottomNav />
      <FloatingWidgets />
    </>
  );
}

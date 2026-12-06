import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import bootstrapCss from 'bootstrap/dist/css/bootstrap.min.css?inline';
import globalCss from '@/styles/global.css?inline';
import difabelCss from '@/styles/vendor/difabel.css?inline';
import { useContentProtection, useStyles } from '@/hooks';
import { loadScript } from '@/utils/loadAssets';
import { ORDER } from '@/utils/styleManager';
import Preloader from './Preloader';
import Topbar from './Topbar';
import Navbar from './Navbar';
import Footer from './Footer';
import MobileBottomNav from './MobileBottomNav';
import FloatingWidgets from './FloatingWidgets';

/** Kerangka halaman publik: top bar, navbar, isi halaman, footer, navigasi bawah, tombol melayang. */
export default function MainLayout() {
  useStyles('bootstrap', bootstrapCss, ORDER.bootstrap);
  useStyles('global', globalCss, ORDER.global);
  useStyles('difabel', difabelCss, ORDER.global + 1);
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

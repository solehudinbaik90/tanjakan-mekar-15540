// Pustaka pihak ketiga untuk widget halaman. Dimuat sesuai kebutuhan (lazy) agar bundle awal tetap kecil.
import { addStyle, ORDER } from './styleManager';
import { loadScript } from './loadAssets';

const cache = {};
const once = (key, fn) => (cache[key] ||= fn());

const loaders = {
  leaflet: () =>
    once('leaflet', async () => {
      const [{ default: L }, { default: css }] = await Promise.all([
        import('leaflet'),
        import('leaflet/dist/leaflet.css?inline'),
      ]);
      window.L = L;
      addStyle('lib-leaflet', css, ORDER.vendor);
    }),
  chart: () =>
    once('chart', async () => {
      const { Chart, registerables } = await import('chart.js');
      Chart.register(...registerables);
      window.Chart = Chart;
    }),
  // jadwal shalat bulanan (beranda): hitung lokal dengan adhan
  jadwal: () =>
    once('jadwal', async () => {
      const { jadwalBulanan } = await import('@/services/prayerService');
      window.bpJadwalBulanan = jadwalBulanan;
    }),
  petakit: async () => {
    await loaders.leaflet();
    await loadScript('/assets/js/peta_kit_uf5w03.js');
  },
  pageflip: () => loadScript('/assets/vendor/pageflip/page-flip.browser_1c1ru0c.js'),
  religius: () => loadScript('/assets/js/religius_tyay5g.js'),
  suara: () => loadScript('/assets/js/suara_artikel_tavm9b.js'),
};

export async function ensureLibs(names = []) {
  for (const n of names) await loaders[n]?.();
}

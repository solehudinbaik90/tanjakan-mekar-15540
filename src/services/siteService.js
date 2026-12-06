import { site } from '@/data/site';
import { mainMenu, bottomNav } from '@/data/menu';
import { themes } from '@/data/themes';

// Lapisan layanan: saat ini membaca data statis; ganti isinya dengan request() bila sudah ada API.
export const siteService = {
  getProfile: async () => site,
  getMenu: async () => ({ mainMenu, bottomNav }),
  getThemes: async () => themes,
};

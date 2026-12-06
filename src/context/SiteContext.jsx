import { createContext, useContext } from 'react';
import { site } from '@/data/site';
import { mainMenu, bottomNav } from '@/data/menu';

const SiteContext = createContext({ site, mainMenu, bottomNav });

export function SiteProvider({ children }) {
  return <SiteContext.Provider value={{ site, mainMenu, bottomNav }}>{children}</SiteContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export const useSite = () => useContext(SiteContext);

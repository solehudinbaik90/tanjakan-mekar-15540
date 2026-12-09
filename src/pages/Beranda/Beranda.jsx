import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Beranda.css?inline';

export default function Beranda() {
  return (
    <PageView
      name="Beranda"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="single"
      
      libs={["jadwal", "leaflet", "chart", "petakit"]}
      vendorCss={["peta_kit"]}
      bootstrap={false}
    />
  );
}

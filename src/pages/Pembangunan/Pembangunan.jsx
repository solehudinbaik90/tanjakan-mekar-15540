import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Pembangunan.css?inline';

export default function Pembangunan() {
  return (
    <PageView
      name="Pembangunan"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["tahun"]}
      libs={["leaflet"]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

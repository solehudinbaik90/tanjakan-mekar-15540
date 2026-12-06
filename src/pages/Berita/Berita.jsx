import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './Berita.css?inline';

export default function Berita() {
  return (
    <PageView
      name="Berita"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["kategori", "urut", "arsip"]}
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

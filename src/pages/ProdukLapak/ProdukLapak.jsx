import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './ProdukLapak.css?inline';

export default function ProdukLapak() {
  return (
    <PageView
      name="ProdukLapak"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="param"
      param="slug"
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

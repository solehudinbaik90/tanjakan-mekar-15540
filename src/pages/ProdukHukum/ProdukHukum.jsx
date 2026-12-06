import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './ProdukHukum.css?inline';

export default function ProdukHukum() {
  return (
    <PageView
      name="ProdukHukum"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="single"
      
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

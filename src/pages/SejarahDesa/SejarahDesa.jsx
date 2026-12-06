import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './SejarahDesa.css?inline';

export default function SejarahDesa() {
  return (
    <PageView
      name="SejarahDesa"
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

import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './Halaman.css?inline';

export default function Halaman() {
  return (
    <PageView
      name="Halaman"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="param"
      param="slug"
      libs={[]}
      vendorCss={["quill-core"]}
      bootstrap={false}
    />
  );
}

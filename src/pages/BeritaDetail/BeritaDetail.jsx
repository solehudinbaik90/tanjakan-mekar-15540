import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './BeritaDetail.css?inline';

export default function BeritaDetail() {
  return (
    <PageView
      name="BeritaDetail"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="param"
      param="slug"
      libs={["suara"]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './KegiatanDetail.css?inline';

export default function KegiatanDetail() {
  return (
    <PageView
      name="KegiatanDetail"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="param"
      param="id"
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

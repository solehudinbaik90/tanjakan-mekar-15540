import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './Pengaduan.css?inline';

export default function Pengaduan() {
  return (
    <PageView
      name="Pengaduan"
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

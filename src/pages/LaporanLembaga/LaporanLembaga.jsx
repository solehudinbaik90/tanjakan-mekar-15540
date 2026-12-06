import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './LaporanLembaga.css?inline';

export default function LaporanLembaga() {
  return (
    <PageView
      name="LaporanLembaga"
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

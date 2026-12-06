import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './LaporanKegiatan.css?inline';

export default function LaporanKegiatan() {
  return (
    <PageView
      name="LaporanKegiatan"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["wilayah", "lembaga", "tab"]}
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

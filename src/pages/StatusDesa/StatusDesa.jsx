import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './StatusDesa.css?inline';

export default function StatusDesa() {
  return (
    <PageView
      name="StatusDesa"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["tahun"]}
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

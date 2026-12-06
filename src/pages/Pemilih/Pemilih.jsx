import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Pemilih.css?inline';

export default function Pemilih() {
  return (
    <PageView
      name="Pemilih"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["dusun"]}
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

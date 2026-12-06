import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Pustaka.css?inline';

export default function Pustaka() {
  return (
    <PageView
      name="Pustaka"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["kategori"]}
      libs={["pageflip"]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

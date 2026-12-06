import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './LembagaDesa.css?inline';

export default function LembagaDesa() {
  return (
    <PageView
      name="LembagaDesa"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["lembaga"]}
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

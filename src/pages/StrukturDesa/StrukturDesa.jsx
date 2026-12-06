import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './StrukturDesa.css?inline';

export default function StrukturDesa() {
  return (
    <PageView
      name="StrukturDesa"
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

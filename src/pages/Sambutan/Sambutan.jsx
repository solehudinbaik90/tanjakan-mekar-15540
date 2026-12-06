import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Sambutan.css?inline';

export default function Sambutan() {
  return (
    <PageView
      name="Sambutan"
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

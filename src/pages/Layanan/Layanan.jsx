import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Layanan.css?inline';

export default function Layanan() {
  return (
    <PageView
      name="Layanan"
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

import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './CekSurat.css?inline';

export default function CekSurat() {
  return (
    <PageView
      name="CekSurat"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="single"
      
      libs={[]}
      vendorCss={[]}
      bootstrap={true}
    />
  );
}

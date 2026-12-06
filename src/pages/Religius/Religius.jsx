import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './Religius.css?inline';

export default function Religius() {
  return (
    <PageView
      name="Religius"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="single"
      
      libs={["religius"]}
      vendorCss={["religius"]}
      bootstrap={false}
    />
  );
}

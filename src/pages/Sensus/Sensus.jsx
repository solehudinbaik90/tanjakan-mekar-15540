import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Sensus.css?inline';

export default function Sensus() {
  return (
    <PageView
      name="Sensus"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="single"
      
      libs={["chart"]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

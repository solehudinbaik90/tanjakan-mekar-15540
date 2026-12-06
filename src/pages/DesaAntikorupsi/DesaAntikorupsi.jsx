import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './DesaAntikorupsi.css?inline';

export default function DesaAntikorupsi() {
  return (
    <PageView
      name="DesaAntikorupsi"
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

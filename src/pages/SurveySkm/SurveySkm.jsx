import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './SurveySkm.css?inline';

export default function SurveySkm() {
  return (
    <PageView
      name="SurveySkm"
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

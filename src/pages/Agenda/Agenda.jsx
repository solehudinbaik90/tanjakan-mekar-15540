import PageView from '@/components/common/PageView';
import views, { meta } from './views';
const scripts = {};
import css from './Agenda.css?inline';

export default function Agenda() {
  return (
    <PageView
      name="Agenda"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="query"
      params={["tab"]}
      libs={[]}
      vendorCss={[]}
      bootstrap={false}
    />
  );
}

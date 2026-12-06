import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Pendaftaran.css?inline';

export default function Pendaftaran() {
  return (
    <PageView
      name="Pendaftaran"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="single"
      
      libs={[]}
      vendorCss={["bootstrap-icons", "auth_portal"]}
      bootstrap={true}
    />
  );
}

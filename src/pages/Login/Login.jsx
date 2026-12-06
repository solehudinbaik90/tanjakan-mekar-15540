import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './Login.css?inline';

export default function Login() {
  return (
    <PageView
      name="Login"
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

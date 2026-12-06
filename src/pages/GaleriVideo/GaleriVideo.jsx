import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './GaleriVideo.css?inline';

export default function GaleriVideo() {
  return (
    <PageView
      name="GaleriVideo"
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

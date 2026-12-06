import PageView from '@/components/common/PageView';
import views, { meta } from './views';
import scripts from './scripts';
import css from './PetaDesa.css?inline';

export default function PetaDesa() {
  return (
    <PageView
      name="PetaDesa"
      views={views}
      meta={meta}
      scripts={scripts}
      css={css}
      kind="single"
      
      libs={["leaflet", "petakit"]}
      vendorCss={["peta_kit"]}
      bootstrap={false}
    />
  );
}

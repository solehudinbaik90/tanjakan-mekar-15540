// CSS tambahan per halaman (diimpor sebagai string agar bisa dipasang/dilepas per halaman).
import petaKit from '@/styles/vendor/peta_kit.css?inline';
import religius from '@/styles/vendor/religius.css?inline';
import religiusUi from '@/styles/vendor/religius_ui.css?inline';
import quillCore from '@/styles/vendor/quill.core.css?inline';
import authPortal from '@/styles/vendor/auth_portal.css?inline';
import bootstrapIcons from 'bootstrap-icons/font/bootstrap-icons.min.css?inline';

export const vendorCss = {
  peta_kit: petaKit,
  religius,
  religius_ui: religiusUi,
  'quill-core': quillCore,
  auth_portal: authPortal,
  'bootstrap-icons': bootstrapIcons,
};

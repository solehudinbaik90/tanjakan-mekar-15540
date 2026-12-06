// CSS tambahan per halaman (diimpor sebagai string agar bisa dipasang/dilepas per halaman).
import petaKit from '@/styles/vendor/peta_kit.css?inline';
import religius from '@/styles/vendor/religius.css?inline';
import quillCore from '@/styles/vendor/quill.core.css?inline';
import authPortal from '@/styles/vendor/auth_portal.css?inline';
import bootstrapIcons from 'bootstrap-icons/font/bootstrap-icons.min.css?inline';

export const vendorCss = {
  peta_kit: petaKit,
  religius,
  'quill-core': quillCore,
  auth_portal: authPortal,
  'bootstrap-icons': bootstrapIcons,
};

import { Fragment, Suspense } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import bootstrapCss from 'bootstrap/dist/css/bootstrap.min.css?inline';
import { useBodyAttrs, useDocumentMeta, useFormInterceptor, useLegacyScripts, useStyles } from '@/hooks';
import { ORDER } from '@/utils/styleManager';
import { vendorCss } from '@/utils/vendorCss';
import PageLoader from './PageLoader';
import NotFound from './NotFound';

/** Menjalankan skrip inline halaman setelah tampilan (lazy) terpasang di dalam <Suspense>. */
function Behaviors({ codes, libs, label }) {
  useLegacyScripts(codes, libs, label);
  return null;
}

/**
 * Pembungkus umum halaman:
 *  - memilih varian tampilan dari query string (?kategori=…) atau parameter rute (/:slug),
 *  - memasang CSS khusus halaman, judul/meta, formulir, dan skrip widget.
 */
export default function PageView({ name, views, meta, scripts, css, kind, params = [], param, libs = [], vendorCss: vendor = [], bootstrap = false }) {
  const [search] = useSearchParams();
  const routeParams = useParams();

  let key = '';
  if (kind === 'query') {
    for (const p of params) {
      const v = search.get(p);
      if (v && views[`${p}=${v}`]) { key = `${p}=${v}`; break; }
    }
  } else if (kind === 'param') {
    key = routeParams[param] ?? '';
  }
  const found = Object.prototype.hasOwnProperty.call(views, key);
  const m = meta[found ? key : ''] || {};
  const View = found ? views[key] : null;

  useStyles('bootstrap', bootstrap ? bootstrapCss : '', ORDER.bootstrap);
  vendor.forEach((v) => useStyles(`vendor-${v}`, vendorCss[v], ORDER.vendor)); // eslint-disable-line react-hooks/rules-of-hooks
  useStyles(`page-${name}`, css, ORDER.page);
  useDocumentMeta(m.title, m.description);
  useBodyAttrs(m.bodyClass, m.htmlAttrs);
  useFormInterceptor();

  if (!View) return <NotFound />;
  const codes = (m.scripts || []).map((id) => scripts[id]).filter(Boolean);
  return (
    <Suspense fallback={<PageLoader />}>
      <Fragment key={key}>
        <View />
        <Behaviors codes={codes} libs={libs} label={key || 'index'} />
      </Fragment>
    </Suspense>
  );
}

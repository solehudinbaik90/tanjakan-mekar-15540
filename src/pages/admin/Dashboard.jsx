import { Link } from 'react-router-dom';
import { Alert, Spinner } from '@/components/common';
import { mutuIkm } from '@/data/opsi';
import { useAsync } from '@/hooks';
import { dashboardService } from '@/services';

const KARTU = [
  { kunci: 'surat_diajukan', label: 'Surat menunggu', to: '/admin/surat', icon: 'fa-envelope-open-text', warna: 'primary' },
  { kunci: 'aduan_baru', label: 'Aduan baru', to: '/admin/aduan', icon: 'fa-bullhorn', warna: 'danger' },
  { kunci: 'pendaftaran_menunggu', label: 'Pendaftaran mandiri', to: '/admin/pendaftaran', icon: 'fa-user-check', warna: 'warning' },
  { kunci: 'lapak_menunggu', label: 'Lapak menunggu', to: '/admin/lapak', icon: 'fa-store', warna: 'info' },
];

export default function Dashboard() {
  const { data, loading, error } = useAsync(() => dashboardService.ringkasan(), []);
  if (loading) return <Spinner />;
  if (error) return <Alert type="danger">{error}</Alert>;
  const d = data || {};
  return (
    <>
      <div className="row g-3 mb-4">
        {KARTU.map((k) => (
          <div className="col-sm-6 col-xl-3" key={k.kunci}>
            <Link to={k.to} className="adm-stat card">
              <div className="card-body d-flex align-items-center gap-3">
                <div className={`ikon bg-${k.warna}-subtle text-${k.warna}`}><i className={`fa-solid ${k.icon}`}></i></div>
                <div><div className="fs-3 fw-bold lh-1">{d[k.kunci] ?? 0}</div><small className="text-muted">{k.label}</small></div>
              </div>
            </Link>
          </div>
        ))}
      </div>
      <div className="row g-3">
        <div className="col-md-4"><div className="card adm-stat"><div className="card-body"><small className="text-muted">Surat diterbitkan</small><div className="fs-2 fw-bold">{d.surat_terbit ?? 0}</div></div></div></div>
        <div className="col-md-4"><div className="card adm-stat"><div className="card-body"><small className="text-muted">Lapak aktif</small><div className="fs-2 fw-bold">{d.lapak_aktif ?? 0}</div></div></div></div>
        <div className="col-md-4">
          <Link to="/admin/survey" className="card adm-stat"><div className="card-body">
            <small className="text-muted">Indeks Kepuasan (IKM) · {d.survei_total ?? 0} responden</small>
            <div className="fs-2 fw-bold">{d.ikm ?? '—'}</div><small>{mutuIkm(d.ikm)}</small>
          </div></Link>
        </div>
      </div>
    </>
  );
}

import { useState } from 'react';
import { Alert, DataTable, Spinner } from '@/components/common';
import { mutuIkm, unsurSkm } from '@/data/opsi';
import { useAsync } from '@/hooks';
import { surveyService } from '@/services';
import { tgl, tglJam } from '@/utils/format';

export default function KelolaSurvey() {
  const ringkas = useAsync(() => surveyService.ringkasanSurvey(), []);
  const [page, setPage] = useState(1);
  const daftar = useAsync(() => surveyService.listSurvey({ page, pageSize: 10 }), [page]);

  const kolomRingkas = [
    { key: 'bulan', header: 'Bulan', render: (r) => tgl(r.bulan).replace(/^\d+ /, '') },
    { key: 'responden', header: 'Responden' },
    ...unsurSkm.map((u, i) => ({ key: `u${i + 1}`, header: u.kode, className: 'text-center' })),
    { key: 'ikm', header: 'IKM', render: (r) => <b>{r.ikm}</b> },
    { key: 'mutu', header: 'Mutu', render: (r) => mutuIkm(Number(r.ikm)) },
  ];
  const kolomDaftar = [
    { key: 'at', header: 'Waktu', render: (r) => tglJam(r.created_at) },
    { key: 'layanan', header: 'Layanan' },
    { key: 'resp', header: 'Responden', render: (r) => <>{r.nama || <i className="text-muted">anonim</i>}<div className="small text-muted">{r.jenis_kelamin} · {r.usia} · {r.pekerjaan}</div></> },
    { key: 'nilai', header: 'U1–U9', render: (r) => <span className="font-monospace">{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => r[`u${n}`]).join(' ')}</span> },
    { key: 'saran', header: 'Kritik & saran', render: (r) => r.kritik_saran || '—' },
  ];

  return (
    <>
      <h2 className="h6 fw-bold mb-2">Ringkasan per bulan</h2>
      <p className="text-muted small">IKM = rata-rata 9 unsur × 25 (skala 25–100). Mutu: A ≥ 88,31 · B ≥ 76,61 · C ≥ 65,00 · D &lt; 65,00.</p>
      {ringkas.error && <Alert type="danger">{ringkas.error}</Alert>}
      {ringkas.loading ? <Spinner /> : <DataTable columns={kolomRingkas} rows={(ringkas.data || []).map((r) => ({ ...r, id: r.bulan }))} empty="Belum ada responden." />}
      <h2 className="h6 fw-bold mt-4 mb-2">Jawaban responden</h2>
      {daftar.error && <Alert type="danger">{daftar.error}</Alert>}
      <DataTable columns={kolomDaftar} rows={daftar.data?.rows} loading={daftar.loading} total={daftar.data?.total} page={page} pageSize={10} onPage={setPage} empty="Belum ada jawaban." />
    </>
  );
}

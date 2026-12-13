import { useState } from 'react';
import { useAsync } from './useAsync';

/** State tabel admin: filter status, pencarian, paginasi + pemuatan data. fetcher({status,q,page,pageSize}) -> {rows,total}. */
export function useTabel(fetcher, { pageSize = 10 } = {}) {
  const [status, setStatusState] = useState('');
  const [q, setQState] = useState('');
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useAsync(() => fetcher({ status, q, page, pageSize }), [status, q, page, pageSize]);
  const setStatus = (v) => { setStatusState(v); setPage(1); };
  const setQ = (v) => { setQState(v); setPage(1); };
  return { rows: data?.rows ?? [], total: data?.total ?? 0, loading, error, reload, page, setPage, pageSize, status, setStatus, q, setQ };
}

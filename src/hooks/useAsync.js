import { useCallback, useEffect, useRef, useState } from 'react';

/** Muat data async dengan status loading/error dan reload(). `fn` dipanggil ulang saat `deps` berubah. */
export function useAsync(fn, deps = []) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [tick, setTick] = useState(0);
  const fnRef = useRef(fn);
  fnRef.current = fn;

  useEffect(() => {
    let batal = false;
    setState((s) => ({ ...s, loading: true, error: null }));
    Promise.resolve()
      .then(() => fnRef.current())
      .then((data) => { if (!batal) setState({ data, loading: false, error: null }); })
      .catch((e) => { if (!batal) setState({ data: null, loading: false, error: e?.message || String(e) }); });
    return () => { batal = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  return { ...state, reload };
}

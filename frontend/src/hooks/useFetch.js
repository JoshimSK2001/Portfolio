import { useEffect, useState } from "react";

export function useFetch(fn, deps = []) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fn()
      .then((result) => {
        if (active) setData(result.data || result);
      })
      .catch((err) => active && setError(err?.response?.data?.message || err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, deps);

  return { data, loading, error };
}

import { useCallback, useEffect, useState } from "react";

// const {data, loading} = usePolling({
//   url: NEWS_URL, 
//   pollInterval: 5000,
//   defaultValue: []
// })

export function usePolling({ url, pollInterval, defaultValue }) {
  const [data, setData] = useState(defaultValue);
  const [loading, setLoading] = useState(true);

  const loadNewsToState = useCallback(async () => {
    setLoading(true);

    try {
      const r = await fetch(url);
      const data = await r.json();
      setData(data);
    }
    finally {
      setLoading(false);
    }
  }, [url]);

  const step = useCallback(() => {
    setTimeout(async () => {
      await loadNewsToState();
      step();
    }, pollInterval);
  }, [pollInterval, loadNewsToState]);

  useEffect(() => {
    loadNewsToState().then(step);
  }, [loadNewsToState, step]);

  return {
    loading,
    data,
  };
}

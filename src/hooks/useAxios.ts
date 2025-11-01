import { useState, useEffect, useCallback } from "react";
import axios, { AxiosRequestConfig } from "axios";

interface UseAxiosReturn {
  data: any;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useAxios(
  url: string,
  config?: AxiosRequestConfig
): UseAxiosReturn {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);

    setError(null);

    try {
      const response = await axios(url, config);
      setData(response.data);
    } catch (err: any) {
      setError(err.message || "Request failed");
    } finally {
      setLoading(false);
    }
  }, [url, config]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

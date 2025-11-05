import { useState, useEffect, useCallback } from "react";
import { AxiosRequestConfig, AxiosResponse } from "axios";
import axiosInstance from "@utils/axiosInstance";

interface UseAxiosReturn {
  data: any;
  loading: boolean;
  error: string | null;
  refetch: (
    overrideConfig?: AxiosRequestConfig
  ) => Promise<AxiosResponse<any> | void>;
}

export function useAxios(
  url: string,
  config?: AxiosRequestConfig
): UseAxiosReturn {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (overrideConfig?: AxiosRequestConfig) => {
    setLoading(true);

    setError(null);

    try {
      const finalConfig = { ...config, ...overrideConfig };
      const response = await axiosInstance(url, finalConfig);
      setData(response.data);
      return response;
    } catch (err: any) {
      setError(err.message || "Request failed");
    } finally {
      setLoading(false);
    }
  }, [url, config]);

  useEffect(() => {
    if (!config?.method || config.method.toLowerCase() === "get") {
      fetchData();
    }
  }, [fetchData, config]);

  return { data, loading, error, refetch: fetchData };
}

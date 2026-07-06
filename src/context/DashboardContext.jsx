import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { dashboardApi } from "@/services/dashboardApi";
import { deriveDashboardViewModel } from "@/utils/calculations";

export const DashboardContext = createContext(undefined);

export function DashboardProvider({ children }) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboard = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const raw = await dashboardApi.getDashboard();
      setData(deriveDashboardViewModel(raw));
    } catch (err) {
      setError(err?.message || "Unable to load your dashboard right now.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const value = useMemo(
    () => ({
      data,
      isLoading,
      error,
      refresh: fetchDashboard,
    }),
    [data, isLoading, error, fetchDashboard]
  );

  return (
    <DashboardContext.Provider value={value}>{children}</DashboardContext.Provider>
  );
}

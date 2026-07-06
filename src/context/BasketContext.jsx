import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { basketApi } from "@/services/basketApi";
import {
  deriveBasketViewModel,
  calculateOverallBasketTotals,
  buildBasketCourseRows,
  filterBasketCourseRows,
} from "@/utils/calculations";

export const BasketContext = createContext(undefined);

export function BasketProvider({ children }) {
  const [baskets, setBaskets] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [basketFilter, setBasketFilter] = useState("All");
  const [sortBy, setSortBy] = useState("alphabetical");

  const fetchBaskets = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const raw = await basketApi.getBaskets();
      setBaskets(raw.map(deriveBasketViewModel));
    } catch (err) {
      setError(err?.message || "Unable to load basket progress right now.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBaskets();
  }, [fetchBaskets]);

  // All derived values computed here (utils/calculations.js) — components
  // and pages only ever receive ready-to-render data.
  const totals = useMemo(
    () => (baskets ? calculateOverallBasketTotals(baskets) : null),
    [baskets]
  );

  const basketNames = useMemo(() => baskets?.map((b) => b.name) ?? [], [baskets]);

  const allCourseRows = useMemo(
    () => (baskets ? buildBasketCourseRows(baskets) : []),
    [baskets]
  );

  const filteredCourseRows = useMemo(
    () => filterBasketCourseRows(allCourseRows, { basketFilter, searchTerm }),
    [allCourseRows, basketFilter, searchTerm]
  );

  const value = useMemo(
    () => ({
      baskets,
      totals,
      basketNames,
      isLoading,
      error,
      refresh: fetchBaskets,
      searchTerm,
      setSearchTerm,
      basketFilter,
      setBasketFilter,
      sortBy,
      setSortBy,
      courseRows: filteredCourseRows,
    }),
    [
      baskets,
      totals,
      basketNames,
      isLoading,
      error,
      fetchBaskets,
      searchTerm,
      basketFilter,
      sortBy,
      filteredCourseRows,
    ]
  );

  return <BasketContext.Provider value={value}>{children}</BasketContext.Provider>;
}

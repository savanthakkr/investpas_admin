import { useState, useMemo } from "react";

export function useSearch<T extends Record<string, any>>(
  data: T[] = [],
  searchKeys: (keyof T)[] = []
) {
  const [query, setQuery] = useState("");

  const filteredData = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return data;

    return data.filter((item) => {
      return searchKeys.some((key) => {
        const value = item[key];

        if (value === null || value === undefined) return false;

        return String(value).toLowerCase().includes(q);
      });
    });
  }, [data, query, searchKeys]);

  return { query, setQuery, filteredData };
}

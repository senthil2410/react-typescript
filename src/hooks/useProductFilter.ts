import { useSearchParams } from "react-router-dom";
import { ProductFilters, FilterParams } from "../types/Product";

export const useProductFilter = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: ProductFilters = {
    search: searchParams.get("search") || "",
    category: searchParams.get("category") || "all",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
  };

  const updateFilters = (newFilters: FilterParams) => {
    const merged = { ...filters, ...newFilters };
    setSearchParams(merged);
  };

  return { filters, updateFilters };
};

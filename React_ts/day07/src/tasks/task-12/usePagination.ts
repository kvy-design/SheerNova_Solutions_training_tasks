import { useState } from "react";

export default function usePagination<T>(
  items: T[],
  pageSize: number
) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(items.length / pageSize);

  const start = (page - 1) * pageSize;
  const currentItems = items.slice(start, start + pageSize);

  const next = () => setPage((prev) => Math.min(prev + 1, totalPages));
  const prev = () => setPage((prev) => Math.max(prev - 1, 1));
  const goTo = (pageNumber: number) =>
    setPage(Math.max(1, Math.min(pageNumber, totalPages)));

  return { currentItems, page, pageSize, totalPages, next, prev, goTo };
}
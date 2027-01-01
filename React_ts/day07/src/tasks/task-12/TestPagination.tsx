import React from "react";
import usePagination from "./usePagination";
import products from "../task-5/Data/products";

export default function () {
  const { currentItems, page, totalPages, next, prev } =
  usePagination(products, 2);

return (
  <div>
    {currentItems.map((item) => (
      <p key={item.id}>{item.name}</p>
    ))}

    <button onClick={prev}>Previous</button>
    <span>{page} / {totalPages}</span>
    <button onClick={next}>Next</button>
  </div>
);
}

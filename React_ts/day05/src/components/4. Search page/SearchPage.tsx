import { useSearchParams } from "react-router-dom";
import products from "./Products";

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("query") || "";
  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "default";
  const page = Number(searchParams.get("page") || 1);

  // Update URL
  function handleSearch(value: string) {
    setSearchParams({
      query: value,
      category,
      sort,
      page: "1",
    });
  }

  function handleCategory(value: string) {
    setSearchParams({
      query,
      category: value,
      sort,
      page: "1",
    });
  }

  function handleSort(value: string) {
    setSearchParams({
      query,
      category,
      sort: value,
      page: "1",
    });
  }

  // Search products
  let filteredProducts = products.filter((product) => {
    return product.name.toLowerCase().includes(query.toLowerCase());
  });

  // Filter category
  if (category !== "all") {
    filteredProducts = filteredProducts.filter((product) => {
      return product.category === category;
    });
  }

  // Sort products
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Pagination
  const itemsPerPage = 3;
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;

  const visibleProducts = filteredProducts.slice(start, end);

  return (
    <div>
      <h1>Search Products</h1>

      <input
        placeholder="Search product"
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
      />

      <select value={category} onChange={(e) => handleCategory(e.target.value)}>
        <option value="all">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Clothing">Clothing</option>
        <option value="Footwear">Footwear</option>
        <option value="Accessories">Accessories</option>
      </select>

      <select value={sort} onChange={(e) => handleSort(e.target.value)}>
        <option value="default">Default</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      {visibleProducts.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>
          <p>{product.category}</p>
          <p>₹{product.price}</p>
        </div>
      ))}

      {visibleProducts.length === 0 && <p>No products found</p>}

      <button
        disabled={page === 1}
        onClick={() =>
          setSearchParams({ query, category, sort, page: String(page - 1) })
        }
      >
        Previous
      </button>

      <span>
        {" "}
        Page {page} of {totalPages || 1}{" "}
      </span>

      <button
        disabled={page >= totalPages}
        onClick={() =>
          setSearchParams({ query, category, sort, page: String(page + 1) })
        }
      >
        Next
      </button>
    </div>
  );
}

import useFetch from "./useFetch";

export default function Products() {
  const { data, loading, error } = useFetch(
    "https://dummyjson.com/products?limit=1"
  );

  if (loading) return <p className="p-4 text-blue-600">Loading...</p>;
  if (error) return <p className="p-4 text-red-500">{error}</p>;

  return (
    <div className="p-5 max-w-xl">
      <h2 className="text-xl font-semibold mb-3">Products</h2>

      <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-auto">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
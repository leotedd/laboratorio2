import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import ErrorBanner from "../components/ErrorBanner";
import ProductTable from "../components/ProductTable";
import { useProducts } from "../assets/hooks/useProducts";
import type { Product } from "../types";

export default function HomePage() {
  const {
    items, loading, error,
    query, search,
    page, totalPages, setPage,
    editOptimistic, removeOptimistic,
  } = useProducts();

  async function handleEdit(id: number, changes: Partial<Product>) {
    await editOptimistic(id, changes);
  }

  async function handleDelete(id: number) {
    await removeOptimistic(id);
  }

  return (
    <div className="mx-auto max-w-5xl p-4 space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link to="/nuevo" className="btn btn-primary">Añadir</Link>
      </header>

      <SearchBar value={query} onChange={search} />

      {loading && <Loader />}
      {error && <ErrorBanner message={error} />}

      <ProductTable items={items} onEdit={handleEdit} onDelete={handleDelete} />

      <Pagination page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
}

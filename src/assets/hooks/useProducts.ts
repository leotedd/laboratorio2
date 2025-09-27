import { useEffect, useMemo, useReducer, useState } from "react";
import type { Product } from "../../types"; // cambia a ../types si tu types.ts está en src/assets

import { getProducts, createProduct, updateProduct, deleteProduct } from "../../api/products";

// ✅ Define el tipo localmente y no dependes de la API
type CreatePayload = Omit<Product, "id">;

type State = {
  items: Product[];
  loading: boolean;
  error: string | null;
};

type Action =
  | { type: "LOAD_START" }
  | { type: "LOAD_SUCCESS"; payload: Product[] }
  | { type: "LOAD_ERROR"; payload: string }
  | { type: "SET_ITEMS"; payload: Product[] };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: null };
    case "LOAD_SUCCESS":
      return { items: action.payload, loading: false, error: null };
    case "LOAD_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "SET_ITEMS":
      return { ...state, items: action.payload };
    default:
      return state;
  }
}

export function useProducts() {
  const [state, dispatch] = useReducer(reducer, {
    items: [],
    loading: false,
    error: null,
  });
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  useEffect(() => {
    (async () => {
      dispatch({ type: "LOAD_START" });
      try {
        const data = await getProducts();
        dispatch({ type: "LOAD_SUCCESS", payload: data });
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Error al cargar";
        dispatch({ type: "LOAD_ERROR", payload: msg });
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? state.items.filter((p) => p.title.toLowerCase().includes(q))
      : state.items;
  }, [state.items, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage]);

  function search(value: string) {
    setQuery(value);
    setPage(1);
  }

  // CRUD con UI optimista
  async function addOptimistic(payload: CreatePayload) {
    const tempId = Date.now();
    const optimistic: Product = { id: tempId, ...payload };
    const prev = state.items;
    dispatch({ type: "SET_ITEMS", payload: [optimistic, ...prev] });
    try {
      const created = await createProduct(payload);
      const replaced = [created, ...prev];
      dispatch({ type: "SET_ITEMS", payload: replaced });
    } catch (e) {
      dispatch({ type: "SET_ITEMS", payload: prev }); // rollback
      throw e;
    }
  }

  async function editOptimistic(id: number, changes: Partial<Product>) {
    const prev = state.items;
    const next = prev.map((p) => (p.id === id ? { ...p, ...changes } : p));
    dispatch({ type: "SET_ITEMS", payload: next });
    try {
      await updateProduct(id, changes);
    } catch (e) {
      dispatch({ type: "SET_ITEMS", payload: prev }); // rollback
      throw e;
    }
  }

  async function removeOptimistic(id: number) {
    const prev = state.items;
    const next = prev.filter((p) => p.id !== id);
    dispatch({ type: "SET_ITEMS", payload: next });
    try {
      await deleteProduct(id);
    } catch (e) {
      dispatch({ type: "SET_ITEMS", payload: prev }); // rollback
      throw e;
    }
  }

  return {
    items: paged,
    loading: state.loading,
    error: state.error,
    query,
    page: currentPage,
    totalPages,
    search,
    setPage,
    addOptimistic,
    editOptimistic,
    removeOptimistic,
    allItems: state.items,
  };
}

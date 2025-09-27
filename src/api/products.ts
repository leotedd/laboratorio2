import type { Product } from "../types";

const BASE_URL = "https://fakestoreapi.com"; // usa https

async function handle<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function getProducts(): Promise<Product[]> {
  const res = await fetch(`${BASE_URL}/products`, { cache: "no-store" });
  return handle<Product[]>(res);
}

type CreatePayload = Pick<Product, "title" | "price" | "description" | "category" | "image">;
type UpdatePayload = Partial<CreatePayload>;

export async function createProduct(payload: CreatePayload): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handle<Product>(res);
}

export async function updateProduct(id: number, payload: UpdatePayload): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handle<Product>(res);
}

export async function deleteProduct(id: number): Promise<Product> {
  const res = await fetch(`${BASE_URL}/products/${id}`, { method: "DELETE" });
  return handle<Product>(res);
}

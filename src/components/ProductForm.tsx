import { useEffect, useRef, useState } from "react";
import type { Product } from "../types";

type CreateFields = Pick<Product, "title" | "price" | "description" | "category" | "image">;
type Props = {
  initial?: Partial<CreateFields>;
  onSubmit: (values: CreateFields) => Promise<void> | void;
  submitLabel?: string;
};

export default function ProductForm({ initial, onSubmit, submitLabel="Guardar" }: Props) {
  const [values, setValues] = useState<CreateFields>({
    title: initial?.title ?? "",
    price: initial?.price ?? 0,
    description: initial?.description ?? "",
    category: initial?.category ?? "misc",
    image: initial?.image ?? "https://via.placeholder.com/200x200.png?text=Product",
  });
  const [errors, setErrors] = useState<{ title?: string; price?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => { titleRef.current?.focus(); }, []);

  function validate(): boolean {
    const e: typeof errors = {};
    if (!values.title.trim()) e.title = "El título es requerido";
    if (!(values.price > 0)) e.price = "El precio debe ser > 0";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    try {
      setSubmitting(true);
      await onSubmit(values);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Título</label>
        <input ref={titleRef} className="input" value={values.title}
          onChange={(e) => setValues(v => ({ ...v, title: e.target.value }))} />
        {errors.title && <p className="text-sm text-red-600 mt-1">{errors.title}</p>}
      </div>
      <div>
        <label className="label">Precio</label>
        <input type="number" className="input" value={values.price}
          onChange={(e) => setValues(v => ({ ...v, price: Number(e.target.value) }))} />
        {errors.price && <p className="text-sm text-red-600 mt-1">{errors.price}</p>}
      </div>
      <div>
        <label className="label">Descripción</label>
        <textarea className="input" value={values.description}
          onChange={(e) => setValues(v => ({ ...v, description: e.target.value }))} />
      </div>
      <div>
        <label className="label">Categoría</label>
        <input className="input" value={values.category}
          onChange={(e) => setValues(v => ({ ...v, category: e.target.value }))} />
      </div>
      <div>
        <label className="label">Imagen (URL)</label>
        <input className="input" value={values.image}
          onChange={(e) => setValues(v => ({ ...v, image: e.target.value }))} />
      </div>
      <div className="flex justify-end">
        <button className="btn btn-primary" disabled={submitting}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

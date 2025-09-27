import { useState } from "react";
import type { Product } from "../types";
import Modal from "./Modal";
import ProductForm from "./ProductForm";
import ConfirmDialog from "./ConfirmDialog";

type Props = {
  items: Product[];
  onEdit: (id: number, changes: Partial<Product>) => Promise<void>;
  onDelete: (id: number) => Promise<void>;
};

export default function ProductTable({ items, onEdit, onDelete }: Props) {
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-3 py-2 text-left text-sm font-semibold">ID</th>
              <th className="px-3 py-2 text-left text-sm font-semibold">Imagen</th>
              <th className="px-3 py-2 text-left text-sm font-semibold">Título</th>
              <th className="px-3 py-2 text-left text-sm font-semibold">Precio</th>
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((p) => (
              <tr key={p.id}>
                <td className="px-3 py-2">{p.id}</td>
                <td className="px-3 py-2">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-12 w-12 object-contain rounded-md border"
                  />
                </td>
                <td className="px-3 py-2">{p.title}</td>
                <td className="px-3 py-2">${p.price.toFixed(2)}</td>
                <td className="px-3 py-2">
                  <div className="flex gap-2 justify-end">
                    <button
                      className="btn"
                      onClick={() => setEditing(p)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn"
                      onClick={() => setDeleting(p)}
                    >
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td
                  className="px-3 py-6 text-center text-gray-500"
                  colSpan={5}
                >
                  Sin resultados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Editar */}
      <Modal
        isOpen={!!editing}
        onClose={() => setEditing(null)}
        title="Editar producto"
      >
        {editing && (
          <ProductForm
            initial={{
              title: editing.title,
              price: editing.price,
              description: editing.description,
              category: editing.category,
              image: editing.image,
            }}
            submitLabel="Actualizar"
            onSubmit={async (vals) => {
              await onEdit(editing.id, vals);
              setEditing(null);
            }}
          />
        )}
      </Modal>

      {/* Eliminar */}
      <ConfirmDialog
        isOpen={!!deleting}
        onClose={() => setDeleting(null)}
        onConfirm={async () => {
          if (deleting) await onDelete(deleting.id);
          setDeleting(null);
        }}
        message={`¿Eliminar el producto "${deleting?.title}"?`}
      />
    </>
  );
}

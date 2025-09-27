import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import { useProducts } from "../assets/hooks/useProducts";

export default function NewProductPage() {
  const nav = useNavigate();
  const { addOptimistic } = useProducts(); // reusa el hook; en una app real usaríamos contexto, aquí basta por fetch inicial

  return (
    <div className="mx-auto max-w-3xl p-4">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Nuevo Producto</h1>
        <button className="btn" onClick={() => nav("/")}>Volver</button>
      </div>

      <ProductForm
        submitLabel="Crear"
        onSubmit={async (vals) => {
          // optimistic UI: agregamos, luego navegamos a home
          await addOptimistic(vals);
          nav("/");
        }}
      />
    </div>
  );
}

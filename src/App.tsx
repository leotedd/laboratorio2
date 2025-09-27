import { Routes, Route, NavLink, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import NewProductPage from "./pages/NewProductPage";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Barra superior */}
      <header className="border-b border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-xl font-bold">
            Products SPA
          </Link>

          <nav className="flex items-center gap-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-sm ${isActive ? "font-semibold underline" : "hover:underline"}`
              }
              end
            >
              Inicio
            </NavLink>
            <NavLink
              to="/nuevo"
              className={({ isActive }) =>
                `text-sm ${isActive ? "font-semibold underline" : "hover:underline"}`
              }
            >
              Nuevo
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Contenido de rutas */}
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/nuevo" element={<NewProductPage />} />
          <Route
            path="*"
            element={
              <div className="text-center py-16">
                <h2 className="text-2xl font-semibold mb-2">404 — No encontrado</h2>
                <p className="mb-6">La ruta que intentas visitar no existe.</p>
                <Link to="/" className="inline-flex rounded-xl px-4 py-2 bg-blue-600 text-white hover:bg-blue-700">
                  Volver al inicio
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Footer simple */}
      <footer className="border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600">
          Fake Store API • Demo académica • UI optimista
        </div>
      </footer>
    </div>
  );
}

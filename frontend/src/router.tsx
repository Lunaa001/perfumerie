import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";
import { Spinner } from "./components/ui/Spinner";

const Home = lazy(() => import("./pages/Home"));
const Catalog = lazy(() => import("./pages/Catalog"));
const ProductDetail = lazy(() => import("./pages/ProductDetail"));
const Cart = lazy(() => import("./pages/Cart"));
const Favorites = lazy(() => import("./pages/Favorites"));
const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts"));
const AdminProductEdit = lazy(() => import("./pages/admin/AdminProductEdit"));
const AdminBrands = lazy(() => import("./pages/admin/AdminBrands"));
const AdminCategories = lazy(() => import("./pages/admin/AdminCategories"));

function PageFallback() {
  return (
    <div className="flex justify-center py-32">
      <Spinner />
    </div>
  );
}

export function AppRouter() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/catalogo" element={<Layout><Catalog /></Layout>} />
        <Route path="/perfume/:slug" element={<Layout><ProductDetail /></Layout>} />
        <Route path="/carrito" element={<Layout><Cart /></Layout>} />
        <Route path="/favoritos" element={<Layout><Favorites /></Layout>} />

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/perfumes"
          element={
            <ProtectedRoute>
              <AdminProducts />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/perfumes/nuevo"
          element={
            <ProtectedRoute>
              <AdminProductEdit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/perfumes/:id/editar"
          element={
            <ProtectedRoute>
              <AdminProductEdit />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/marcas"
          element={
            <ProtectedRoute>
              <AdminBrands />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categorias"
          element={
            <ProtectedRoute>
              <AdminCategories />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Suspense>
  );
}

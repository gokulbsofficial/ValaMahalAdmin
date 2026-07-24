import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AdminLayout } from "./components/layout/AdminLayout";
import { Dashboard } from "./pages/Dashboard";
import { ProductList } from "./pages/products/ProductList";
import { ProductForm } from "./pages/products/ProductForm";
import { VariantManagement } from "./pages/products/VariantManagement";
import { CategoryList } from "./pages/categories/CategoryList";
import { OrderList } from "./pages/orders/OrderList";
import { OrderDetail } from "./pages/orders/OrderDetail";
import { CustomerList } from "./pages/customers/CustomerList";
import { CustomerDetail } from "./pages/customers/CustomerDetail";
import { Inventory } from "./pages/inventory/Inventory";
import { Reports } from "./pages/reports/Reports";
import { Settings } from "./pages/settings/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          <Route path="products" element={<ProductList />} />
          <Route path="products/new" element={<ProductForm />} />
          <Route path="products/:id/edit" element={<ProductForm />} />
          <Route path="products/:id/variants" element={<VariantManagement />} />

          <Route path="categories" element={<CategoryList />} />

          <Route path="orders" element={<OrderList />} />
          <Route path="orders/:id" element={<OrderDetail />} />

          <Route path="customers" element={<CustomerList />} />
          <Route path="customers/:id" element={<CustomerDetail />} />

          <Route path="inventory" element={<Inventory />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

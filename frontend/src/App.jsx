import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminPlaceholder from "./admin/pages/AdminPlaceholder";

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdminRoute && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetails />} />  
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/products" element={<AdminPlaceholder title="Products" message="Product management will be developed here later." />} />
        <Route path="/admin/categories" element={<AdminPlaceholder title="Categories" message="Category management will be developed here later." />} />
        <Route path="/admin/orders" element={<AdminPlaceholder title="Orders" message="Order management will be developed here later." />} />
        <Route path="/admin/customers" element={<AdminPlaceholder title="Customers" message="Customer management will be developed here later." />} />
        <Route path="/admin/messages" element={<AdminPlaceholder title="Messages" message="Customer messages will be managed here later." />} />
        <Route path="/admin/discounts" element={<AdminPlaceholder title="Discounts" message="Discount management will be developed here later." />} />
        <Route path="/admin/reviews" element={<AdminPlaceholder title="Reviews" message="Review management will be developed here later." />} />
        <Route path="/admin/reports" element={<AdminPlaceholder title="Reports" message="Reports and analytics will be developed here later." />} />
        <Route path="/admin/settings" element={<AdminPlaceholder title="Settings" message="Admin settings will be developed here later." />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;

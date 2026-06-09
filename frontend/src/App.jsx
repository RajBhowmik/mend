import { Routes, Route } from "react-router-dom";
import ScrollProgressBar from "./components/ScrollProgressBar";
import { ToastProvider } from "./components/site/Toast";
import Landing from "./pages/Landing";
import ProductDetail from "./pages/ProductDetail";
import Guide from "./pages/Guide";
import Account from "./pages/Account";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ToastProvider>
      <ScrollProgressBar />
      <div className="cursor-glow min-h-[100dvh]">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/guide" element={<Guide />} />
          <Route path="/account" element={<Account />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </ToastProvider>
  );
}
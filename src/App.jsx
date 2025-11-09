import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shop from "./pages/Shop";
import LandingPage from "./pages/LandingPage";
import About from "./pages/About";
import Header from "./components/header/Header";
import Dock from "./components/Dock";
import CartPage from "./pages/CartPage";
import ProductDetail from "./pages/ProductDetail";

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="relative container mx-auto min-h-screen">
          <Header />
          <div className="md:py-10">
            <Routes>
              <Route path="/" element={<Shop />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/productdetail/:id" element={<ProductDetail />} />
              <Route path="/home" element={<LandingPage />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
          <Dock />
        </div>
      </BrowserRouter>
    </>
  );
}

export default App;

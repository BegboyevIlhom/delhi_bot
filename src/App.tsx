import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ShopProvider } from "./context/ShopContext";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import Catalog, { CategoryPage } from "./pages/Catalog";
import ProductPage from "./pages/Product";
import Promotions from "./pages/Promotions";
import About from "./pages/About";
import Delivery from "./pages/Delivery";
import Contacts from "./pages/Contacts";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import SearchResults from "./pages/SearchResults";
import NotFound from "./pages/NotFound";

/**
 * TUZATISH: original saytda routing umuman yo'q edi — 15 ta havola
 * `href="#"` edi va butun sayt bitta sahifadan iborat edi.
 */
export default function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/katalog" element={<Catalog />} />
            <Route path="/katalog/:slug" element={<CategoryPage />} />
            <Route path="/mahsulot/:slug" element={<ProductPage />} />
            <Route path="/aksiyalar" element={<Promotions />} />
            <Route path="/biz-haqimizda" element={<About />} />
            <Route path="/yetkazib-berish" element={<Delivery />} />
            <Route path="/kontaktlar" element={<Contacts />} />
            <Route path="/savat" element={<Cart />} />
            <Route path="/sevimlilar" element={<Favorites />} />
            <Route path="/qidiruv" element={<SearchResults />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ShopProvider>
  );
}

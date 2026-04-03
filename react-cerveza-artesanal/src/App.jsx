import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import NavBar from "./components/NavBar";
import ItemDetail from "./pages/ItemDetail";
import Cervezas from "./pages/Cervezas";
import Nosotros from "./pages/Nosotros";
import Contacto from "./pages/Contacto";
import Footer from "./components/Footer";


function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
       <Route path="/" element={<Home />} />
       <Route path="/cervezas" element={<Cervezas />} />
       <Route path="/nosotros" element={<Nosotros />} />
       <Route path="/contacto" element={<Contacto />} />
       <Route path="/cart" element={<Cart />} />
       <Route path="/producto/:id" element={<ItemDetail />} />
      </Routes>
      <Footer />

    </BrowserRouter>
  );
}
export default App;
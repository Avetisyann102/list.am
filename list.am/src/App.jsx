import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import Home from "./pages/home.jsx";
import Information from "./pages/Information.jsx";
import Favourite from "./pages/favourite.jsx"
import HetadardzKap from "./pages/hetadardzKap.jsx";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/information" element={<Information />} />
            <Route path="//favourite.jsx" element={<Favourite />} />
            <Route path="/hetadardzKap" element={<HetadardzKap/>}/>
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
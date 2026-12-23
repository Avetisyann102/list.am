import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import Home from "./pages/home.jsx";
import Information from "./pages/Information.jsx";
import Favourite from "./pages/favourite.jsx";
import HetadardzKap from "./pages/informationPages/hetadardzKap.jsx";
import MerMasin from "./pages/informationPages/MerMasin.jsx";
import HajaxakiTrvoxHarcer from "./pages/informationPages/hajaxakiTrvoxHarcer.jsx";
import HaytarautyunneriHraparakmanKanonner from "./pages/informationPages/haytararutyunneriHraparakmanKanonner.jsx";
import OgtagorcmanPaymanner from "./pages/informationPages/ogtagorcmanPaymanner.jsx";
import GaxtniutyanQaxaqakanutyun from "./pages/informationPages/gaxtniutyanQaxaqakanutyun.jsx";
import AnsharjGuyq from "./pages/categoryPages/ansharjGuyq.jsx"
import Transport from "./pages/categoryPages/transport.jsx"
import Pahestamaser from "./pages/categoryPages/pahestamaser.jsx"
import Elektronika from "./pages/categoryPages/elektronika.jsx"
import Ashxatanq from "./pages/categoryPages/ashxatanq.jsx"
import Carayutyunner from "./pages/categoryPages/carayutyunner.jsx"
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
            <Route path="/favourite.jsx" element={<Favourite />} />
            <Route path="/hetadardzKap" element={<HetadardzKap />} />
            <Route path="/MerMasin.jsx" element={<MerMasin />} />
            <Route
              path="/hajaxakiTrvoxHarcer.jsx"
              element={<HajaxakiTrvoxHarcer />}
            />
            <Route
              path="/haytararutyunneriHraparakmanKanonner.jsx"
              element={<HaytarautyunneriHraparakmanKanonner />}
            />
            <Route
              path="/ogtagorcmanPaymanner.jsx"
              element={<OgtagorcmanPaymanner />}
            />
            <Route
              path="/gaxtniutyanQaxaqakanutyun.jsx"
              element={<GaxtniutyanQaxaqakanutyun />}
            />
            <Route
              path="/ansharjGuyq.jsx"
              element={<AnsharjGuyq/>}
            />
            <Route
              path="/transport.jsx"
              element={<Transport/>}
            />
            <Route
              path="/pahestamaser.jsx"
              element={<Pahestamaser/>}
            />
            <Route
              path="/elektronika.jsx"
              element={<Elektronika/>}
            />
            <Route
              path="/ashxatanq.jsx"
              element={<Ashxatanq/>}
            />
            <Route
              path="/carayutyunner.jsx"
              element={<Carayutyunner/>}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

import Header from "./components/header/header";
import Footer from "./components/footer/footer";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Էջի բովանդակությունը */}
      </main>

      <Footer />
    </div>
  );
}
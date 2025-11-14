import "./App.css";
import Movies from "./pages/Movies";
import { MovieCartProvider } from "./context/MovieCartContext";
import { NavbarComp } from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MovieCartList } from "./components/MovieCartList";

export default function App() {
  return (
    <Router>
      <MovieCartProvider>
        <div className="min-h-screen bg-gray-900 text-white w-full">
          {/* Navbar tampil di semua halaman */}
          <NavbarComp />

          <main className="p-4">
            <Routes>
              <Route path="/" element={<Movies />} />
              <Route path="/cart" element={<MovieCartList />} />
            </Routes>
          </main>
        </div>
      </MovieCartProvider>
    </Router>
  );
}

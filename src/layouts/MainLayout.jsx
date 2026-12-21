import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      const scrollToTarget = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
          return true;
        }
        return false;
      };

      if (!scrollToTarget()) {
        const timer = setTimeout(scrollToTarget, 100);
        return () => clearTimeout(timer);
      }
      return;
    }

    // Reset scroll ke paling atas setiap berpindah halaman tanpa hash
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      {/* Navbar default — selalu tampil dan tidak hilang saat pindah page */}
      <Navbar />

      {/* Konten Halaman yang berganti-ganti */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer default — selalu ada di bawah */}
      <Footer />
    </div>
  );
}

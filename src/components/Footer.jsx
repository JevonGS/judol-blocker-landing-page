import { Link } from "react-router-dom";
import iconRounded from "../assets/icons/icon-rounded.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A213B] text-slate-300 py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 text-white font-extrabold text-xl">
              <img
                src={iconRounded}
                alt="Logo Judol Blocker"
                className="w-12 h-12 sm:w-14 sm:h-14 object-contain shrink-0"
              />
              <span>Judol Blocker</span>
            </Link>
            <p className="text-sm max-w-sm text-slate-300 leading-relaxed">
              Solusi perlindungan digital pintar untuk mencegah akses ke situs judi online.
              Menjaga lingkungan digital keluarga dan orang terdekat tetap aman dan sehat.
            </p>
          </div>

          {/* Navigasi Cepat */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-3">
              Navigasi
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/#fitur" className="hover:text-white transition-colors">
                  Fitur
                </Link>
              </li>
              <li>
                <Link to="/#cara-kerja" className="hover:text-white transition-colors">
                  Cara Kerja
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-3">
              Legal
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy-policy" className="hover:text-white transition-colors">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-white transition-colors">
                  Ketentuan Layanan
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p>© {currentYear} Judol Blocker. Semua hak cipta dilindungi.</p>
          <p className="text-slate-400">Dibuat untuk Indonesia yang lebih sehat bebas judol.</p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "react-router-dom";
import iconRounded from "../assets/icons/icon-rounded.png";

export default function Navbar() {
  return (
    <header className="w-full bg-[#1A213B] border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo / Brand */}
        <Link to="/" className="flex items-center gap-2 sm:gap-3">
          <img
            src={iconRounded}
            alt="Logo Judol Blocker"
            className="w-12 h-12 sm:w-16 sm:h-16 object-contain shrink-0"
          />
          <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white">
            Judol Blocker
          </span>
        </Link>

        {/* Navigation Items */}
        <div className="flex items-center gap-4 sm:gap-8">
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-200">
            <Link to="/#fitur" className="hover:text-white transition-colors">
              Fitur
            </Link>
            <Link to="/#cara-kerja" className="hover:text-white transition-colors">
              Cara Kerja
            </Link>
          </nav>

          <a
            href="https://chromewebstore.google.com/detail/judol-blocker/hndapoihgiiomcpienpeeedecbmoefac"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 sm:px-6 py-2 sm:py-2.5 bg-[#f03d4e] hover:bg-[#d92a3c] text-white text-xs sm:text-sm font-bold rounded-xl transition-all shadow-sm hover:shadow active:scale-95 text-center"
          >
            Download
          </a>
        </div>
      </div>
    </header>
  );
}

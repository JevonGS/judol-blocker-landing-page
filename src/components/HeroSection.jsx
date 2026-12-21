import tanganImg from "../assets/images/tangan cui.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-6 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Kolom Kiri: Copywriting, CTA & Stats (Center di Mobile, Left di Desktop) */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 leading-[1.2] lg:leading-[1.15] tracking-tight mb-4 sm:mb-5">
              Lindungi diri anda dan orang terdekat dari{" "}
              <span className="text-[#f03d4e]">judi online.</span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0">
              Judol Blocker memblokir ribuan situs judi online secara otomatis.
              Didukung AI canggih, aktif dalam satu klik, dan sepenuhnya gratis.
            </p>

            {/* CTA Button */}
            <div className="w-full sm:w-auto flex flex-col items-center lg:items-start gap-2.5">
              <a
                href="https://chromewebstore.google.com/detail/judol-blocker/hndapoihgiiomcpienpeeedecbmoefac"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 sm:gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#f03d4e] hover:bg-[#d92a3c] text-white font-bold text-xs sm:text-sm lg:text-base rounded-2xl shadow-lg shadow-[#f03d4e]/25 transition-all hover:scale-[1.02] active:scale-95 w-full sm:w-auto text-center"
              >
                {/* Download Tray Icon */}
                <svg
                  className="w-5 h-5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                  />
                </svg>
                <span>Tambahkan ke Browser Sekarang — 100% Gratis</span>
              </a>
              <p className="text-xs text-slate-500 font-medium">
                Mendukung Google Chrome, Microsoft Edge, dan Brave
              </p>
            </div>

            {/* Social Proof / Statistik (Centered di Mobile) */}
            <div className="grid grid-cols-3 gap-3 sm:gap-8 pt-8 sm:pt-10 mt-2 border-t border-slate-100 w-full max-w-lg mx-auto lg:mx-0">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  5,000+
                </div>
                <div className="text-[11px] sm:text-sm text-slate-500 font-medium mt-0.5">
                  Situs Diblokir
                </div>
              </div>

              <div className="flex flex-col items-center lg:items-start text-center lg:text-left border-l border-slate-100 pl-3 sm:pl-8">
                <div className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  10K+
                </div>
                <div className="text-[11px] sm:text-sm text-slate-500 font-medium mt-0.5">
                  Pengguna Aktif
                </div>
              </div>

              <div className="flex flex-col items-center lg:items-start text-center lg:text-left border-l border-slate-100 pl-3 sm:pl-8">
                <div className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-1">
                  4.9
                  <span className="text-amber-400 text-base sm:text-xl leading-none">
                    ★
                  </span>
                </div>
                <div className="text-[11px] sm:text-sm text-slate-500 font-medium mt-0.5">
                  Rating
                </div>
              </div>
            </div>
          </div>

          {/* Kolom Kanan: Mockup Browser */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end w-full">
            <div className="w-full max-w-md bg-white rounded-3xl p-3 sm:p-4 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-slate-100">
              {/* Window Header: Dots di kiri & URL bar full ke kanan */}
              <div className="flex items-center gap-3 pb-3 px-1 pt-0.5">
                {/* 3 Dots */}
                <div className="flex items-center gap-1.5 shrink-0 pl-0.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>

                {/* URL Bar: Mengisi penuh ke kanan dan teks condong ke kiri */}
                <div className="flex-1 bg-slate-100 rounded-full py-1.5 px-4 text-[11px] font-medium text-slate-400 tracking-wide text-left truncate">
                  situs-judi-online.com
                </div>
              </div>

              {/* Window Body: Red Warning Screen */}
              <div className="bg-[#f03d4e] rounded-2xl p-6 sm:p-8 text-center text-white flex flex-col items-center justify-center">
                {/* Hand Image */}
                <img
                  src={tanganImg}
                  alt="Peringatan Stop Judi Online"
                  className="w-20 sm:w-30 h-auto object-contain mb-4 filter drop-shadow-md"
                />

                <h3 className="text-lg sm:text-xl font-bold tracking-tight mb-1">
                  Situs Judi Online Terdeteksi
                </h3>

                <p className="text-white/90 text-xs sm:text-[13px] mb-5">
                  Jangan biarkan judol merusak hidupmu.
                </p>

                {/* Malicious URL box */}
                <div className="w-full bg-black/20 rounded-xl py-2 px-3 text-[11px] sm:text-xs text-white/90 flex items-center justify-center gap-1.5 font-mono truncate">
                  <span className="text-[#ff949f]">•</span>
                  <span>situs-judi-online.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

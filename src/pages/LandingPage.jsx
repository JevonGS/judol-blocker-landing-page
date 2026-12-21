import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";

export default function LandingPage() {
  const features = [
    {
      title: "One-Click Protection",
      description: "Nyalakan atau matikan fitur blokir dengan mudah.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          {/* Toggle icon */}
          <rect x="2" y="6" width="20" height="12" rx="6" />
          <circle cx="8" cy="12" r="3" fill="currentColor" />
        </svg>
      ),
    },
    {
      title: "Instant Alert System",
      description: "Peringatan instan ketika situs judi terdeteksi.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          {/* Bell icon */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
      ),
    },
    {
      title: "Smart AI Detection",
      description:
        "Dilengkapi AI canggih untuk mendeteksi dan memblokir situs judol secara real-time.",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          {/* Brain / AI icon */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L4.2 15.3"
          />
        </svg>
      ),
    },
    {
      title: "Report Website",
      description:
        "Mudah laporkan salah blokir (whitelist) atau situs judol lolos (blacklist).",
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          {/* Flag icon */}
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"
          />
        </svg>
      ),
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Download Ekstensi",
      description:
        "Tambahkan Judol Blocker ke browser Chrome kamu secara gratis, tanpa akun.",
    },
    {
      number: "02",
      title: "Aktifkan Pemblokiran",
      description:
        "Nyalakan toggle sekali, ekstensi langsung aktif melindungi semua tab.",
    },
    {
      number: "03",
      title: "Jelajahi dengan Aman",
      description:
        "Nikmati internet tanpa gangguan situs judi online yang mencoba masuk.",
    },
  ];

  return (
    <div>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Fitur Section */}
      <section id="fitur" className="py-14 sm:py-24 bg-[#fafbfc]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <span className="text-[#f03d4e] font-extrabold text-xs tracking-widest uppercase block mb-2 sm:mb-3">
              FITUR
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Fitur Canggih untuk Menjaga Keamanan Anda
            </h2>
          </div>

          {/* Grid 4 Kartu Fitur */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {features.map((feature, idx) => (
              <FeatureCard
                key={idx}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 3. Cara Kerja Section */}
      <section id="cara-kerja" className="py-16 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="text-[#f03d4e] font-extrabold text-xs tracking-widest uppercase block mb-2 sm:mb-3">
              CARA KERJA
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Mulai dalam 3 langkah mudah
            </h2>
          </div>

          {/* 3 Langkah dengan Panah Pemisah */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-4 max-w-5xl mx-auto">
            {steps.map((step, idx) => (
              <div
                key={step.number}
                className="flex flex-col md:flex-row items-center flex-1 w-full"
              >
                {/* Konten Langkah */}
                <div className="flex flex-col items-center text-center flex-1 px-4">
                  {/* Lingkaran Angka Merah */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#f03d4e] text-white flex items-center justify-center font-bold text-base sm:text-lg mb-4 sm:mb-6 shadow-md shadow-[#f03d4e]/25">
                    {step.number}
                  </div>

                  <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2">
                    {step.title}
                  </h3>

                  <p className="text-slate-500 text-xs sm:text-sm leading-relaxed max-w-xs">
                    {step.description}
                  </p>
                </div>

                {/* Panah Chevron di antara langkah (hanya muncul di desktop) */}
                {idx < steps.length - 1 && (
                  <div className="hidden md:flex text-[#f03d4e] text-xl font-bold px-2 -mt-14 select-none">
                    ›
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </div>
  );
}

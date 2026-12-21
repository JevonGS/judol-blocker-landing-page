export default function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-300 flex flex-col items-start">
      {/* Icon Wrapper */}
      <div className="w-12 h-12 rounded-2xl bg-[#fff1f2] text-[#f03d4e] flex items-center justify-center mb-5">
        {icon}
      </div>

      {/* Title */}
      <h3 className="font-bold text-base sm:text-lg text-slate-900 mb-2 tracking-tight">
        {title}
      </h3>

      {/* Description */}
      <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

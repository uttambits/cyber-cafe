export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#2fa4ff_0%,#1590ec_25%,#0a74d6_55%,#3d98e3_78%,#9ad0fb_100%)]" />
      <div className="absolute -left-40 -top-40 h-[560px] w-[560px] rounded-full bg-[#5cbcff] opacity-50 blur-[120px]" />
      <div className="absolute right-[4%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#7fd0ff] opacity-40 blur-[110px]" />
      <div className="absolute -bottom-48 left-[30%] h-[480px] w-[680px] rounded-full bg-[#0661c4] opacity-50 blur-[130px]" />
      <div className="absolute -bottom-24 right-[10%] h-[300px] w-[300px] rounded-full bg-[#ff7a1a] opacity-[0.14] blur-[120px]" />
      <div className="absolute inset-0 opacity-[0.4] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black_30%,transparent_100%)]" />
      <svg
        className="absolute -right-0 -top-0 h-[780px] w-[780px] text-white opacity-[0.12]"
        viewBox="0 0 800 800"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="400" cy="400" r="420" />
        <circle cx="400" cy="400" r="320" />
        <circle cx="400" cy="400" r="230" />
        <circle cx="400" cy="400" r="150" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-[#05408a]/20" />
    </div>
  );
}

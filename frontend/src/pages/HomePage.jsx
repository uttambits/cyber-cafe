import { Link } from "react-router-dom";
import {
  Printer,
  ScanLine,
  FileText,
  Monitor,
  Camera,
  Copy,
  ArrowRight,
  CheckCircle,
  Star,
  Wifi,
  Award,
  Clock,
  Users,
  Shield,
  BadgeCheck,
  HandCoins,
  Fingerprint,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { updatesAPI } from "../api";
import { useEffect, useState } from "react";
import UpdateCard from "../components/user/UpdateCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import OwnerSection from "../components/common/OwnerSection";

const perks = ["Quick replies", "Friendly support", "Walk-ins welcome"];

// Inline SVG illustration — no image files needed, scales to any width
function ContactIllustration() {
  return (
    <svg
      viewBox="0 0 480 400"
      className="w-full max-w-md h-auto mx-auto"
      role="img"
      aria-label="Illustration of a chat window with phone, email and location icons"
    >
      <defs>
        <filter id="cs-soft" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="9"
            floodColor="#0f172a"
            floodOpacity="0.18"
          />
        </filter>
        <linearGradient id="cs-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f5f9" />
        </linearGradient>
      </defs>

      {/* background blobs */}
      <circle cx="240" cy="205" r="172" fill="#e0f2fe" />
      <circle cx="240" cy="205" r="122" fill="#bae6fd" fillOpacity="0.55" />

      {/* decor */}
      <circle cx="82" cy="118" r="6" fill="#38bdf8" />
      <circle cx="420" cy="196" r="5" fill="#a78bfa" />
      <circle
        cx="64"
        cy="210"
        r="9"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3"
      />
      <path
        d="M432 262v14M425 269h14"
        stroke="#0ea5e9"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M120 52v14M113 59h14"
        stroke="#a78bfa"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* monitor */}
      <g filter="url(#cs-soft)">
        <rect x="118" y="104" width="244" height="168" rx="16" fill="#0f172a" />
        <rect
          x="130"
          y="116"
          width="220"
          height="144"
          rx="8"
          fill="url(#cs-screen)"
        />
      </g>
      <rect x="226" y="272" width="28" height="26" fill="#334155" />
      <rect x="192" y="296" width="96" height="10" rx="5" fill="#334155" />

      {/* chat window header */}
      <rect x="130" y="116" width="220" height="24" rx="8" fill="#0ea5e9" />
      <rect x="130" y="128" width="220" height="12" fill="#0ea5e9" />
      <circle cx="144" cy="128" r="4" fill="#ffffff" fillOpacity="0.9" />
      <rect
        x="154"
        y="125"
        width="56"
        height="6"
        rx="3"
        fill="#ffffff"
        fillOpacity="0.85"
      />

      {/* incoming bubble */}
      <rect x="144" y="150" width="112" height="34" rx="12" fill="#e0f2fe" />
      <rect x="154" y="158" width="76" height="6" rx="3" fill="#7dd3fc" />
      <rect x="154" y="170" width="52" height="6" rx="3" fill="#7dd3fc" />

      {/* outgoing bubble */}
      <rect x="224" y="194" width="112" height="34" rx="12" fill="#0ea5e9" />
      <rect
        x="234"
        y="202"
        width="76"
        height="6"
        rx="3"
        fill="#ffffff"
        fillOpacity="0.9"
      />
      <rect
        x="234"
        y="214"
        width="48"
        height="6"
        rx="3"
        fill="#ffffff"
        fillOpacity="0.9"
      />

      {/* typing bubble */}
      <rect x="144" y="236" width="52" height="18" rx="9" fill="#e2e8f0" />
      <circle cx="160" cy="245" r="3" fill="#94a3b8" />
      <circle cx="170" cy="245" r="3" fill="#94a3b8" />
      <circle cx="180" cy="245" r="3" fill="#94a3b8" />

      {/* floating envelope (top right) */}
      <g transform="translate(348 58)" filter="url(#cs-soft)">
        <rect width="76" height="54" rx="12" fill="#8b5cf6" />
        <path
          d="M10 16l28 20 28-20"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="70" cy="4" r="10" fill="#ef4444" />
      </g>

      {/* floating phone (bottom left) */}
      <g transform="translate(78 292)" filter="url(#cs-soft)">
        <circle r="32" fill="#22c55e" />
        <g
          transform="translate(-14 -14) scale(1.17)"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </g>
      </g>

      {/* floating map pin (bottom right) */}
      <g transform="translate(404 316)" filter="url(#cs-soft)">
        <circle r="30" fill="#f97316" />
        <g
          transform="translate(-13 -14) scale(1.08)"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </g>
      </g>
    </svg>
  );
}

function HeroBackground() {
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
      <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_45%,black_30%,transparent_100%)]" />
      <svg
        className="absolute -right-80 -top-20 h-[780px] w-[780px] text-white opacity-[0.12]"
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

const features = [
  {
    icon: Printer,
    title: "Document Printing",
    desc: "B&W and color printing with high quality laser printers",
    color: "bg-blue-50 text-blue-500",
  },
  {
    icon: ScanLine,
    title: "Scanning Services",
    desc: "Scan to PDF, JPG up to 600 DPI resolution",
    color: "bg-purple-50 text-purple-500",
  },
  {
    icon: FileText,
    title: "Form Filling",
    desc: "Expert help with government and official forms",
    color: "bg-orange-50 text-orange-500",
  },
  {
    icon: Monitor,
    title: "PC Rental",
    desc: "Comfortable, high-speed computers by the hour",
    color: "bg-brand-50 text-brand-500",
  },
  {
    icon: Camera,
    title: "Passport Photos",
    desc: "Professional ID photos in standard sizes",
    color: "bg-pink-50 text-pink-500",
  },
  {
    icon: Copy,
    title: "Photocopying",
    desc: "Fast copies of documents, IDs and certificates",
    color: "bg-green-50 text-green-500",
  },
  {
    icon: HandCoins,
    title: "Money deposit/withdraw",
    desc: "Money withdraw/deposit by Aadhaar, mobile and account no.",
    color: "bg-rose-50 text-rose-500",
  },
  {
    icon: Camera,
    title: "Passport & License",
    desc: "Government Id's like Passport and license issues",
    color: "bg-teal-50 text-teal-500",
  },
  {
    icon: Fingerprint,
    title: "Aadhaar updating",
    desc: "Updating — name, address, DOB, and mobile number.",
    color: "bg-fuchsia-50 text-fuchsia-500",
  },
];

const steps = [
  {
    num: "01",
    title: "Register & Login",
    desc: "Create your free account in under a minute",
  },
  {
    num: "02",
    title: "Pick a Service",
    desc: "Browse our services and choose what you need",
  },
  {
    num: "03",
    title: "Submit & Track",
    desc: "Upload documents and track your request in real time",
  },
  {
    num: "04",
    title: "Collect & Pay",
    desc: "Come in, collect your order, and pay at counter",
  },
];

const testimonials = [
  {
    name: "Rahul Kumar",
    role: "Student",
    text: "Got my form filling done in minutes. Super helpful staff and easy to track online!",
    stars: 5,
  },
  {
    name: "Priya Singh",
    role: "Teacher",
    text: "Best printing quality in town. Booked my PC slot online and everything was ready.",
    stars: 5,
  },
  {
    name: "Amit Sharma",
    role: "Business Owner",
    text: "I use Shaurya eServices for all my document work. Affordable, fast, and always reliable.",
    stars: 5,
  },
];

const ownerStats = [
  { icon: Clock, value: "10+", label: "Years Experience" },
  { icon: Users, value: "10,000+", label: "Customers Served" },
  { icon: Award, value: "#1", label: "Rated in Area" },
  { icon: Shield, value: "100%", label: "Satisfaction" },
];

const heroImages = [
  "/images/hero11.webp",
  "/images/hero12.webp",
  "/images/hero13.webp",
  "/images/hero14.webp",
];

export default function HomePage() {
  const { isAuthenticated } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 10000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="animate-fade-in">
      <section className="relative min-h-[95vh] flex items-center overflow-hidden text-white py-24 px-4">
        <HeroBackground />
        <div className="relative max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center animate-slide-up">
          <div className="mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur border border-white/20 rounded-full px-4 py-1.5 text-xs font-medium mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-slow" />
              Open Now · 8 AM – 8 PM Daily
            </div>
            <p className="text-md text-surface-50 max-w-2xl mx-auto mb-4 leading-relaxed">
              Welcome to the Shaurya eservices
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold font-display leading-tight mb-6">
              Your Smart
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                Cyber Café
              </span>
            </h1>
            <p className="text-md text-surface-50 max-w-lg mx-auto mb-10 leading-relaxed">
              Printing, scanning, form filling, PC rental — all in one place.
              Book online, track your requests, and skip the queue.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/updates"
                className="btn-danger self-center text-base shadow-brand"
              >
                Check updates
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="btn-outline self-center text-base border-white/30 text-white hover:bg-white/10"
                >
                  Create Free Account
                </Link>
              )}
              {isAuthenticated && (
                <Link
                  to="/services"
                  className="btn-outline self-center text-base border-white/30 text-white hover:bg-white/10"
                >
                  Explore services
                </Link>
              )}
            </div>
            <div className="flex flex-wrap gap-6 justify-center text-sm text-surface-100 pt-10">
              {[
                "10+ Years of Service",
                // "10,000+ Happy Customers",
                // "100 % Satisfaction",
                "Fast Turnaround",
              ].map((b) => (
                <div key={b} className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-green-400" />
                  {b}
                </div>
              ))}
            </div>
          </div>

          <div className="relative w-full max-w-md mx-auto overflow-hidden">
            <img
              src={heroImages[0]}
              alt=""
              aria-hidden="true"
              className="w-full h-auto opacity-0 pointer-events-none select-none"
            />

            {heroImages.map((src, index) => (
              <img
                key={src}
                src={src}
                alt={`Hero illustration ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-contain transition-all duration-1000 ease-in-out ${
                  index === currentIndex
                    ? "opacity-100 scale-100"
                    : "opacity-0 scale-95 pointer-events-none"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              Professional digital services at affordable prices
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="flex items-start gap-4 p-5 rounded-2xl border border-surface-100 hover:border-brand-200 hover:shadow-card transition-all group"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="text-heading mb-1 group-hover:text-brand-500 transition-colors">
                    {title}
                  </h3>
                  <p className="text-regular">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services" className="btn-primary">
              View All Services & Pricing <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-surface-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">
              Simple, fast, and transparent process
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ num, title, desc }) => (
              <div key={num} className="text-center">
                <div className="w-14 h-14 bg-brand-500 text-white rounded-2xl flex items-center justify-center mx-auto mb-4 font-mono font-semibold text-lg shadow-brand">
                  {num}
                </div>
                <h3 className="text-heading mb-2">{title}</h3>
                <p className="text-regular">{desc}</p>
              </div>
            ))}
          </div>
          {!isAuthenticated && (
            <div className="text-center mt-12">
              <Link to="/register" className="btn-primary text-base px-8">
                Get Started Free <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">What Customers Say</h2>
            <p className="section-subtitle">
              Join thousands of satisfied customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, text, stars }) => (
              <div key={name} className="card">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-regular mb-4">{text}</p>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center">
                    <span className="text-brand-700 font-bold text-sm">
                      {name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="text-heading">{name}</p>
                    <p className="text-xs text-surface-500">{role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <OwnerSection />
      <section className="py-10 px-4 bg-white overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 mt-10 gap-8">
            {ownerStats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="flex flex-col items-center text-center p-3 rounded-2xl border border-brand-50"
              >
                <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center mb-2">
                  <Icon size={16} className="text-brand-500" />
                </div>
                <span className="text-lg font-bold font-display text-surface-900">
                  {value}
                </span>
                <span className="text-regular mt-0.5">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <LatestUpdatesSection /> */}
      <section className="py-20 px-4 bg-surface-50">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 ">
          {/* Left: text + button */}
          <div className="text-center md:text-left order-2 md:order-1">
            <span className="inline-block text-xs font-semibold tracking-widest text-brand-600 uppercase bg-brand-100 rounded-full px-3 py-1 mb-4">
              Contact
            </span>
            <h2 className="section-title leading-tight mb-4">
              Need help? We're just a message away.
            </h2>
            <p className="text-regular mb-6 max-w-md mx-auto md:mx-0">
              Questions about a service, pricing or your request? Reach out and
              our team will get back to you as soon as possible.
            </p>

            <ul className="flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 mb-8">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-1.5 text-regular">
                  <CheckCircle size={15} className="text-green-500" />
                  {p}
                </li>
              ))}
            </ul>

            <Link to="/contact" className="btn-primary">
              Contact Us <ArrowRight size={18} />
            </Link>
          </div>

          {/* Right: SVG illustration */}
          <div className="order-1 md:order-2">
            <ContactIllustration />
          </div>
        </div>
      </section>
    </div>
  );
}

function LatestUpdatesSection() {
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    updatesAPI
      .getLatest()
      .then((res) => setUpdates(res?.data[0]?.data?.updates))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (!loading && updates.length === 0) return null;

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className=" text-center mb-10">
          <div>
            <h2 className="section-title">Daily Updates</h2>
            <p className="section-subtitle">
              Latest notifications, job alerts & announcements
            </p>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner size="lg" className="py-20" />
        ) : (
          <div className="grid grid-cols-1 gap-5">
            {updates.map((u) => (
              <UpdateCard key={u.id} update={u} />
            ))}
          </div>
        )}

        <div className="text-center mt-8 ">
          <Link to="/updates" className="btn-primary">
            View All Updates <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

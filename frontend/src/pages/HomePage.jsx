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
  Rss,
  HandCoins,
  Fingerprint,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { updatesAPI } from "../api";
import { useEffect, useState } from "react";
import UpdateCard from "../components/user/UpdateCard";
import LoadingSpinner from "../components/common/LoadingSpinner";
import { formatDate } from "../utils/helpers";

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

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="animate-fade-in">
      <section className="relative min-h-[95vh] flex items-center overflow-hidden bg-gradient-to-br from-brand-800 via-brand-600 to-brand-700 text-white py-24 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center animate-slide-up">
          {/* <div className="w-full flex flex-col items-center lg:items-start text-center lg:text-left order-last lg:order-first"> */}
          <div className="max-w-5xl mx-auto text-center">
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
                to="/services"
                className="btn-danger self-center text-base shadow-brand"
              >
                Explore Services <ArrowRight size={18} />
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
                  to="/booking"
                  className="btn-outline self-center text-base border-white/30 text-white hover:bg-white/10"
                >
                  Book a PC Slot
                </Link>
              )}
            </div>
          </div>

          {/* Image: on top below lg, right column at lg and up */}
          {/* <div className="w-full max-w-sm mx-auto order-first lg:order-last"> */}
          <div className="w-full max-w-sm mx-auto">
            <img
              src="/images/hero.svg"
              alt="Hero illustration"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
        {/* <div className="flex flex-wrap gap-6 justify-center text-sm text-surface-100">
          {[
            "10+ Years of Service",
            "10,000+ Happy Customers",
            "100 % Satisfaction",
            "Fast Turnaround",
          ].map((b) => (
            <div key={b} className="flex items-center gap-1.5">
              <CheckCircle size={14} className="text-green-400" />
              {b}
            </div>
          ))}
        </div> */}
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

      <section className="py-10 px-4 bg-surface-50 overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-medium tracking-widest text-brand-500 uppercase mb-3">
              Meet the Owner
            </span>
            <h2 className="section-title">
              The Person Behind Shaurya eServices
            </h2>
            <p className="section-subtitle">
              Serving the community with dedication since 2014
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-card border border-surface-200 bg-white">
            <div className="relative bg-gradient-to-br from-brand-500 to-brand-700 flex items-end justify-center min-h-[360px] lg:min-h-0 overflow-hidden">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                <svg
                  className="absolute inset-0 w-full h-full opacity-10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="dots"
                      x="0"
                      y="0"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx="2" cy="2" r="1.5" fill="white" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#dots)" />
                </svg>
              </div>

              <div className="relative z-10 flex flex-col items-center py-10 px-8 my-auto">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-white/20 blur-xl scale-110" />
                  <div className="relative w-48 h-48 lg:w-64 lg:h-64 rounded-full border-4 border-white/40 shadow-2xl overflow-hidden bg-brand-100">
                    <img
                      src="/images/profile.png"
                      alt="Anuj Prasad"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="absolute bottom-3 right-2.5 lg:bottom-5 lg:right-5 w-10 h-10 rounded-full flex items-center justify-center shadow-lg">
                    <BadgeCheck
                      size={40}
                      className="text-brand-50 fill-brand-500"
                    />
                  </div>
                </div>

                <div className="mt-6 text-center text-white">
                  <h3 className="text-2xl font-bold font-display">
                    Anuj Prasad
                  </h3>
                  <p className="text-brand-100 text-sm mt-1">
                    Founder & Owner · Shaurya eServices
                  </p>
                  <p className="text-brand-100 text-sm mt-1">
                    10+ years of experience
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center p-8 lg:p-12">
              <div className="text-7xl leading-none text-brand-200 font-display -mb-5 font-extrabold flip-y select-none">
                "
              </div>

              <h3 className="text-2xl font-semibold text-brand-500 mb-4 -mt-4">
                Passionate about helping people access digital services.
              </h3>

              <p className="text-regular mb-4">
                I started Shaurya eServices in 2014 with a simple goal — to give
                everyone in our community access to fast, affordable, and
                reliable digital services. Back then, getting a document printed
                meant standing in long queues with no certainty of quality.
              </p>

              <p className="text-regular mb-8">
                Today, we serve hundreds of customers every week — students,
                professionals, and businesses — with a full range of services
                and a seamless online booking system that I built from the
                ground up. I'm proud that Shaurya eServices has become the most
                trusted name for digital services in our area.
              </p>

              <div className="flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-surface-100">
                <div>
                  <p className="font-signature font-light text-brand-500 text-xl italic">
                    Anuj Prasad
                  </p>
                  <p className="text-xs text-surface-500 mt-0.5">
                    Founder - Shaurya eServices
                  </p>
                </div>
              </div>
            </div>
          </div>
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

      <LatestUpdatesSection />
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

// frontend/src/components/home/OwnerSectionSvg.jsx   (NEW FILE)
import { CheckCircle } from "lucide-react";

// ── Edit your details here ───────────────────────────────────────────────────
const OWNER = {
  name: "Uttam Kumar",
  business: "Shaurya eServices",
  since: 2014,
  photo: null, // e.g. '/owner-photo.jpg' (put the file in /public) — replaces the avatar
};

const highlights = [
  "10+ Years Experience",
  "10,000+ Customers Served",
  "100% Satisfaction",
];

// Inline SVG illustration — no image files needed, scales to any width
function OwnerIllustration({ name, business, photo }) {
  return (
    <svg
      viewBox="0 0 480 440"
      className="w-full max-w-md h-auto mx-auto"
      role="img"
      aria-label={`Illustration of ${name}, owner of ${business}`}
    >
      <defs>
        <filter id="os-soft" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="9"
            floodColor="#0f172a"
            floodOpacity="0.18"
          />
        </filter>
        <clipPath id="os-clip">
          <circle cx="240" cy="215" r="122" />
        </clipPath>
      </defs>

      {/* background blobs */}
      <circle cx="240" cy="215" r="192" fill="#e0f2fe" />
      <circle cx="240" cy="215" r="150" fill="#bae6fd" fillOpacity="0.55" />

      {/* decor */}
      <circle cx="70" cy="214" r="6" fill="#38bdf8" />
      <circle cx="430" cy="214" r="5" fill="#a78bfa" />
      <circle
        cx="160"
        cy="46"
        r="9"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="3"
      />
      <path
        d="M330 36v14M323 43h14"
        stroke="#a78bfa"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M418 392v14M411 399h14"
        stroke="#0ea5e9"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* avatar disc */}
      <g filter="url(#os-soft)">
        <circle cx="240" cy="215" r="128" fill="#ffffff" />
      </g>
      <circle cx="240" cy="215" r="122" fill="#dbeafe" />

      {photo ? (
        <image
          href={photo}
          x="118"
          y="93"
          width="244"
          height="244"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#os-clip)"
        />
      ) : (
        <g clipPath="url(#os-clip)">
          {/* suit */}
          <path
            d="M112 345 C112 292 165 272 240 272 C315 272 368 292 368 345 Z"
            fill="#4b7bab"
          />
          <path
            d="M205 276 L240 345 L180 345 C160 318 170 290 205 276 Z"
            fill="#345b85"
          />
          <path
            d="M275 276 L240 345 L300 345 C320 318 310 290 275 276 Z"
            fill="#345b85"
          />
          {/* shirt, tie */}
          <path d="M214 274 L240 322 L266 274 Z" fill="#f8fafc" />
          <path
            d="M232 286 L248 286 L244 296 L252 340 L240 352 L228 340 L236 296 Z"
            fill="#ef6b73"
          />
          {/* neck + ears */}
          <rect x="224" y="236" width="32" height="42" rx="8" fill="#f9c4ac" />
          <circle cx="197" cy="205" r="8" fill="#f9c4ac" />
          <circle cx="283" cy="205" r="8" fill="#f9c4ac" />
          {/* head */}
          <ellipse cx="240" cy="200" rx="43" ry="51" fill="#ffdcca" />
          {/* hair */}
          <path
            d="M195 196 C189 150 214 134 241 134 C268 134 291 150 285 196 C277 176 263 168 241 168 C219 168 203 176 195 196 Z"
            fill="#34536f"
          />
        </g>
      )}

      {/* white ring */}
      <circle
        cx="240"
        cy="215"
        r="122"
        fill="none"
        stroke="#ffffff"
        strokeWidth="7"
      />

      {/* verified badge */}
      <g transform="translate(332 312)" filter="url(#os-soft)">
        <circle r="23" fill="#ffffff" />
        <circle r="18" fill="#0ea5e9" />
        <path
          d="M-8 0l6 6 11-12"
          fill="none"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* award badge (top left) */}
      <g transform="translate(96 112)" filter="url(#os-soft)">
        <circle r="31" fill="#f59e0b" />
        <g
          transform="translate(-14 -14) scale(1.17)"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </g>
      </g>

      {/* users badge (top right) */}
      <g transform="translate(392 104)" filter="url(#os-soft)">
        <circle r="31" fill="#8b5cf6" />
        <g
          transform="translate(-14 -14) scale(1.17)"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </g>
      </g>

      {/* star badge (bottom left) */}
      <g transform="translate(84 322)" filter="url(#os-soft)">
        <circle r="29" fill="#ec4899" />
        <g
          transform="translate(-13 -13) scale(1.08)"
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </g>
      </g>

      {/* clock badge (right) */}
      <g transform="translate(414 296)" filter="url(#os-soft)">
        <circle r="27" fill="#22c55e" />
        <g
          transform="translate(-13 -13) scale(1.08)"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </g>
      </g>
    </svg>
  );
}

export default function OwnerSectionSvg() {
  const { name, business, since, photo } = OWNER;

  return (
    <section className="py-20 px-4 bg-surface-50 overflow-hidden">
        <div className="text-center mb-10">
          <h2 className="section-title">Meet the Owner</h2>
          <p className="section-subtitle">
            The Person Behind Shaurya eServices
          </p>
        </div>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10 rounded-3xl bg-gradient-to-br from-brand-50 via-white to-brand-50 border border-brand-100 p-8 sm:p-12 lg:p-16 ">
        {/* Left: illustration + name */}
        <div className="text-center">
          <OwnerIllustration name={name} business={business} photo={photo} />
          <h3 className="text-2xl font-semibold font-display text-surface-900 -mt-2">
            {name}
          </h3>
          <p className="text-sm font-medium text-brand-600 mt-1">
            Founder &amp; Owner · {business}
          </p>
        </div>

        {/* Right: story */}
        <div className="text-center md:text-left">
          <h2 className="section-title text-2xl mb-4 -mt-4">
            Passionate about helping people access digital services.
          </h2>

          <p className="text-regular mb-4">
            I started {business} in {since} with a simple goal — to give
            everyone in our community access to fast, affordable, and reliable
            digital services. Back then, getting a document printed meant
            standing in long queues with no certainty of quality.
          </p>
          <p className="text-regular mb-6">
            Today, we serve hundreds of customers every week — students,
            professionals, and businesses — with a full range of services and a
            seamless online booking system that I built from the ground up. I'm
            proud that {business} has become the most trusted name for digital
            services in our area.
          </p>

          <div className="pt-5 border-t border-brand-100">
            <p className="font-display italic text-xl text-brand-600">
              {name}
            </p>
            <p className="text-xs text-surface-400 mt-0.5">
              Founder – {business}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

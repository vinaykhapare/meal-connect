import Donatecard from "../utils/Donatecard";
import Marqueeanimation from "../utils/Marqueeanimation";
import { Link } from "react-router-dom";

// MUI Joy components
import Button from "@mui/joy/Button";

// MUI Icons
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import GroupsIcon from "@mui/icons-material/Groups";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import RestaurantIcon from "@mui/icons-material/Restaurant";

/* ── Clean architectural metric card ── */
function StatCard({ number, period, title, description, icon }) {
  return (
    <article className="group flex flex-col justify-between bg-white p-7 sm:p-8 border-b md:border-b-0 md:border-r last:border-b-0 last:border-r-0 border-slate-200/80 transition-colors duration-150 hover:bg-blue-50/30">
      <div>
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600">
            <span aria-hidden="true" className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
              {icon}
            </span>
            {period}
          </span>
        </div>

        <p className="text-[clamp(2.25rem,3.5vw,3rem)] font-bold text-slate-800 font-serif tabular-nums leading-none tracking-tight mb-3">
          {number}
        </p>

        <h3 className="text-base font-semibold text-slate-800 mb-1.5">
          {title}
        </h3>
        <p className="text-sm text-slate-500 leading-relaxed">
          {description}
        </p>
      </div>

      <Link
        to="/about"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 no-underline w-fit transition-colors duration-150"
      >
        View Details
        <ArrowForwardIcon
          aria-hidden="true"
          sx={{ fontSize: 15, transition: "transform 0.16s ease" }}
          className="group-hover:translate-x-0.5"
        />
      </Link>
    </article>
  );
}

/* ── Open editorial stat item ── */
function HeroStat({ value, label }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-2xl sm:text-[1.75rem] font-bold text-slate-800 font-serif tabular-nums leading-none">
        {value}
      </span>
      <span className="text-xs sm:text-[13px] text-slate-500 font-medium">
        {label}
      </span>
    </div>
  );
}

/* ══════════════════════════════
   HOME PAGE
══════════════════════════════ */
export default function Home() {
  return (
    <div className="relative bg-slate-50 overflow-x-hidden font-sans">

      <main className="max-w-[1280px] mx-auto px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-16 pb-16 lg:pb-24">

        {/* ════════════════════════════
            HERO SECTION — Asymmetric editorial split
        ════════════════════════════ */}
        <section className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-16 items-center">

          {/* ── Left: Editorial copy ── */}
          <div className="flex flex-col animate-[fadeUp_0.45s_cubic-bezier(0.22,1,0.36,1)_both]">

            {/* Quiet eyebrow rule */}
            <div className="flex items-center gap-3 mb-6">
              <span aria-hidden="true" className="w-8 h-[2px] bg-blue-600 rounded-full" />
              <span className="text-[13px] font-semibold text-blue-600">
                Nourishing Communities
              </span>
            </div>

            {/* Display headline */}
            <h1 className="text-[clamp(2.6rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.025em] text-slate-800 font-serif mb-6">
              Every meal
              <br />
              <span className="italic text-blue-600">changes a life.</span>
            </h1>

            {/* Lead copy */}
            <p className="text-base sm:text-[17px] text-slate-600 leading-[1.65] max-w-[490px] mb-5">
              Join us in sharing this experience with families who need it most.
              Together, we can end food insecurity — one meal at a time.
            </p>

            {/* Quiet quote */}
            <blockquote className="text-[15px] italic text-slate-500 border-l-2 border-blue-200 pl-4 leading-relaxed max-w-[460px] font-serif mb-8">
              &ldquo;Food is not just eating energy. It&rsquo;s an experience.&rdquo;
            </blockquote>

            {/* Primary & secondary actions */}
            <div className="flex items-center gap-3.5 flex-wrap mb-10 sm:mb-12">
              <Button
                component={Link}
                to="/donate"
                size="lg"
                color="primary"
                endDecorator={<FavoriteIcon aria-hidden="true" sx={{ fontSize: 16 }} />}
                sx={{
                  height: 48,
                  borderRadius: "10px",
                  px: 3.25,
                  fontSize: "0.95rem",
                  background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
                  boxShadow: "0 2px 6px rgba(37,99,235,0.22)",
                  fontWeight: 600,
                  "&:hover": {
                    background: "linear-gradient(135deg, #2563eb 0%, #1e40af 100%)",
                    boxShadow: "0 6px 18px rgba(37,99,235,0.3)",
                  },
                  "&:active": { transform: "scale(0.98)" },
                  transition: "background-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
                }}
              >
                Donate Now
              </Button>

              <Button
                component={Link}
                to="/about"
                size="lg"
                variant="outlined"
                color="primary"
                sx={{
                  height: 48,
                  borderRadius: "10px",
                  px: 3,
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  borderColor: "primary.200",
                  bgcolor: "white",
                  "&:hover": {
                    background: "primary.50",
                    borderColor: "primary.400",
                  },
                  "&:active": { transform: "scale(0.98)" },
                  transition: "background-color 0.16s ease, border-color 0.16s ease, transform 0.12s ease",
                }}
              >
                Our Mission
              </Button>
            </div>

            {/* Clean open hairline stats strip */}
            <div className="pt-7 border-t border-slate-200 grid grid-cols-3 gap-4 sm:gap-8 max-w-[460px]">
              <HeroStat value="12k+" label="Lives Touched" />
              <HeroStat value="467" label="Families/Month" />
              <HeroStat value="129" label="Meals Today" />
            </div>
          </div>

          {/* ── Right: Clean visual frame + docked donation bar ── */}
          <div className="flex flex-col gap-4 animate-[fadeUp_0.5s_0.08s_cubic-bezier(0.22,1,0.36,1)_both] max-lg:order-first">
            <div className="relative rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-lg shadow-slate-200/60">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=1000&q=80"
                alt="Children receiving food"
                className="w-full h-[300px] sm:h-[380px] lg:h-[430px] object-cover object-center block"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-blue-900/25 via-transparent to-transparent pointer-events-none"
              />

              {/* Subtle status badge inside top corner */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-sm border border-slate-100 text-xs font-medium text-slate-700">
                <span aria-hidden="true" className="w-2 h-2 rounded-full bg-green-400" />
                Active collections today
              </div>
            </div>

            {/* Docked donation widget — sits cleanly below the photo instead of overlapping it */}
            <div className="bg-white rounded-2xl border border-blue-100 p-4 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-3 px-0.5">
                <div className="flex items-center gap-2">
                  <RestaurantIcon aria-hidden="true" sx={{ fontSize: 16, color: "#1d4ed8" }} />
                  <span className="text-sm font-semibold text-slate-800">Make a Donation</span>
                </div>
                <span className="text-xs font-medium text-blue-600">Quick action</span>
              </div>
              <Donatecard />
            </div>
          </div>
        </section>

        {/* ════════════════════════════
            LIVE IMPACT — Architectural 3-col strip
        ════════════════════════════ */}
        <section className="mt-20 lg:mt-24" aria-labelledby="live-impact-heading">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-[13px] font-semibold text-blue-600 mb-1.5">
                Live Impact
              </p>
              <h2 id="live-impact-heading" className="text-2xl sm:text-3xl font-bold text-slate-800 font-serif leading-tight">
                Meals moving across communities
              </h2>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-blue-600 no-underline transition-colors duration-150"
            >
              See full impact
              <ArrowForwardIcon aria-hidden="true" sx={{ fontSize: 15 }} />
            </Link>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-sm grid grid-cols-1 md:grid-cols-3">
            <StatCard
              number="129"
              period="Today"
              title="Daily Distribution"
              description="Meals served to families today"
              icon={<TrendingUpIcon sx={{ fontSize: 18 }} />}
            />
            <StatCard
              number="467"
              period="This Month"
              title="Monthly Reach"
              description="Families supported this month"
              icon={<GroupsIcon sx={{ fontSize: 18 }} />}
            />
            <StatCard
              number="12k+"
              period="All Time"
              title="Total Impact"
              description="Lives touched since we started"
              icon={<FavoriteIcon sx={{ fontSize: 18 }} />}
            />
          </div>
        </section>

      </main>

      {/* Full-width Marquee */}
      <div className="border-t border-b border-blue-100 bg-white">
        <Marqueeanimation />
      </div>
    </div>
  );
}

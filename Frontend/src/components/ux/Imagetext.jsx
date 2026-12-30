// import React from 'react';
import { motion } from 'framer-motion';
import Chip from '@mui/joy/Chip';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import Agreementmodal from '../modals/Agreementmodal';
import video from "../../assets/video/WhatsApp Video 2025-02-22 at 20.03.34_afb9e94a.mp4";

/* ── Small feature pill ── */
function FeaturePill({ icon, label }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-100 rounded-lg">
      <span aria-hidden="true" className="text-blue-600 flex items-center">{icon}</span>
      <span className="text-xs font-semibold text-blue-700">
        {label}
      </span>
    </div>
  );
}

/* ── Floating stat badge ── */
function StatBadge({ value, label, position }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.45, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute z-10 flex items-center gap-3 bg-white/95 backdrop-blur-md
        rounded-xl px-3.5 py-2.5 shadow-lg border border-white/80 ${position}`}
    >
      <p
        className="text-lg sm:text-xl font-bold text-transparent bg-clip-text leading-none font-serif tabular-nums"
        style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
      >
        {value}
      </p>
      <p className="text-xs text-slate-500 font-medium leading-tight max-w-[84px]">
        {label}
      </p>
    </motion.div>
  );
}

/* ════════════════════════════════
   MAIN COMPONENT
════════════════════════════════ */
function Imagetext() {
  return (
      <section className="relative w-full min-h-[calc(100vh-68px)] bg-slate-50 flex flex-col lg:flex-row">

        {/* ══════════════════════
            LEFT — Video panel
        ══════════════════════ */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 lg:w-[52%] flex items-center justify-center
            bg-gradient-to-br from-blue-600 to-blue-900
            p-6 sm:p-10 md:p-12 min-h-[42vh] lg:min-h-[calc(100vh-64px)]"
        >
          {/* Dot-grid overlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "24px 24px",
            }}
          />

          {/* Video */}
          <div className="relative w-full max-w-lg">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl ring-4 ring-white/10">
              <video
                src={video}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover block"
                style={{ maxHeight: "68vh" }}
              />
              {/* Blue tint overlay at bottom */}
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating stat badges — kept inside viewport on mobile */}
            <StatBadge
              value="10K+"
              label="People fed so far"
              position="top-3 right-3 md:-top-4 md:-right-6"
            />
            <StatBadge
              value="150+"
              label="NGO partners active"
              position="bottom-3 left-3 md:-bottom-4 md:-left-6"
            />
          </div>
        </motion.div>

        {/* ══════════════════════
            RIGHT — Text panel
        ══════════════════════ */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 flex-1 flex flex-col justify-center
            px-6 sm:px-10 md:px-14 py-12 lg:py-16"
        >
          {/* Eyebrow */}
          <div>
            <Chip
              variant="soft"
              color="primary"
              size="sm"
              sx={{
                fontSize: "0.75rem",
                fontWeight: 600,
                px: 2,
                mb: 3,
              }}
            >
              Food Donation Platform
            </Chip>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-slate-800 mb-4 font-serif">
            Welcome to{" "}
            <span
              className="italic text-transparent bg-clip-text block"
              style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
            >
              MealConnect
            </span>
          </h1>

          {/* Body */}
          <p className="text-slate-500 text-base leading-relaxed max-w-md mb-8">
            We are dedicated to reducing food waste and helping those in need.
            Our platform bridges the gap between surplus food and hungry families —
            one meal at a time. Join us in our mission to make a real difference.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            <FeaturePill icon={<RestaurantOutlinedIcon sx={{ fontSize: 15 }} />} label="Zero Food Waste" />
            <FeaturePill icon={<HandshakeOutlinedIcon sx={{ fontSize: 15 }} />} label="NGO Network" />
            <FeaturePill icon={<LocationOnOutlinedIcon sx={{ fontSize: 15 }} />} label="50+ Cities" />
            <FeaturePill icon={<VerifiedOutlinedIcon sx={{ fontSize: 15 }} />} label="Safe & Verified" />
          </div>

          {/* Divider */}
          <div
            aria-hidden="true"
            className="w-16 h-1 rounded-full mb-8"
            style={{ background: "linear-gradient(90deg, #3b82f6, #1d4ed8)" }}
          />

          {/* CTA — Agreementmodal */}
          <div>
            <Agreementmodal />
          </div>

          {/* Social proof */}
          <div className="mt-8 flex items-center gap-3">
            {/* Clean monogram avatar stack */}
            <div aria-hidden="true" className="flex -space-x-2">
              {["R", "A", "P", "S"].map((initial) => (
                <div
                  key={initial}
                  className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-xs font-semibold text-blue-700"
                >
                  {initial}
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 leading-snug">
              <span className="text-slate-700 font-semibold tabular-nums">200+ donors</span>{" "}
              already making a difference
            </p>
          </div>
        </motion.div>

      </section>
  );
}

export default Imagetext;
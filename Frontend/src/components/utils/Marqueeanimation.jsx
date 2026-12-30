import { motion } from 'framer-motion';

/* ── Dot separator between phrases ── */
const Dot = () => (
  <span aria-hidden="true" className="inline-flex items-center mx-6 text-blue-300 text-lg select-none">
    •
  </span>
);

/* ── Single marquee track ── */
const MarqueeTrack = ({ items, duration, reverse = false }) => {
  // Duplicate items so the loop is seamless
  const doubled = [...items, ...items];

  return (
    <div className="flex overflow-hidden w-full">
      <motion.div
        className="flex items-center flex-shrink-0 whitespace-nowrap"
        animate={{ x: reverse ? ["0%", "50%"] : ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          duration,
        }}
      >
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center">
            <span
              className="text-xl md:text-2xl font-semibold tracking-tight select-none font-serif"
            >
              {item}
            </span>
            <Dot />
          </span>
        ))}
      </motion.div>
    </div>
  );
};

/* ════════════════════════════════
   MAIN COMPONENT
════════════════════════════════ */
const Marqueeanimation = () => {
  const row1 = [
    "Building bridges, sharing hope",
    "One meal at a time",
    "Nourishing communities",
    "Together we thrive",
  ];

  const row2 = [
    "Donate food, change lives",
    "No one sleeps hungry",
    "Join the movement",
    "Compassion in action",
  ];

  return (
      <div className="relative w-full bg-white overflow-hidden py-5 px-4 sm:px-6 flex flex-col gap-3.5">

        {/* Soft left/right fade masks */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-white to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-white to-transparent" />

        {/* Row 1 — left to right, blue text */}
        <div className="flex items-center">
          <div
            className="flex-shrink-0 px-3.5 py-1 mr-4 rounded-md text-xs font-semibold z-20"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
              color: "white",
            }}
          >
            Our Mission
          </div>
          <div className="flex-1 overflow-hidden">
            <MarqueeTrack
              items={row1}
              duration={30}
            />
          </div>
        </div>

        {/* Thin divider */}
        <div className="mx-2 h-px bg-gradient-to-r from-transparent via-blue-100 to-transparent" />

        {/* Row 2 — right to left, slate text */}
        <div className="flex items-center">
          <div
            className="flex-shrink-0 px-3.5 py-1 mr-4 rounded-md text-xs font-semibold z-20 border border-blue-200"
            style={{
              color: "#2563eb",
              background: "#eff6ff",
            }}
          >
            Our Values
          </div>
          <div className="flex-1 overflow-hidden">
            <MarqueeTrack
              items={row2}
              duration={24}
              reverse
            />
          </div>
        </div>
      </div>
  );
};

export default Marqueeanimation;
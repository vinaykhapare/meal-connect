// import React from 'react'
import { useEffect, useRef } from "react";
import Typography from "@mui/joy/Typography";
import Chip from "@mui/joy/Chip";
import Button from "@mui/joy/Button";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";

import img1  from "../../assets/decoration/FoodDonation.jpg";
import img2  from "../../assets/decoration/HAI_20191125_WFP-Alexis_Masciarelli_0975.jpg";
import img3  from "../../assets/decoration/Hungry.jpg";
import img4  from "../../assets/decoration/joinus.jpg";
import img5  from "../../assets/decoration/kenya-photo-5.jpg";
import img6  from "../../assets/decoration/Kids.jpg";
import img7  from "../../assets/decoration/ourmission.jpg";
import img8  from "../../assets/About/help.jpg";
import img9  from "../../assets/decoration/pexels-thom-gonzalez-3126166-6836476.jpg";
import img10 from "../../assets/decoration/hunger_1665841206251_1665841211558_1665841211558.avif";
import img11 from "../../assets/decoration/WF1692199_IMG_1756-1024x683.jpg";
import img12 from "../../assets/decoration/th (4).jpeg";

/* ── Reusable image tile ── */
function ImgTile({ src, alt = "", className = "", tint = false, tall = false }) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl group
        ${tall ? "row-span-2" : ""}
        ${className}
      `}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      {/* Blue brand tint on hover */}
      <div
        className={`
          absolute inset-0 transition-opacity duration-500
          ${tint
            ? "bg-gradient-to-t from-blue-900/50 via-blue-700/10 to-transparent opacity-60"
            : "bg-gradient-to-t from-blue-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100"
          }
        `}
      />
    </div>
  );
}

/* ── Big mission word ── */
function MissionWord({ word, accent = false, delay = "0s" }) {
  return (
    <div
      className="flex items-center justify-center rounded-2xl select-none px-3"
      style={{ animationDelay: delay }}
    >
      <span
        className={`
          font-bold leading-none tracking-tight text-center font-serif
          ${accent
            ? "text-transparent bg-clip-text"
            : "text-slate-800"
          }
        `}
        style={{
          fontSize: "clamp(2.1rem, 5.2vw, 4.75rem)",
          ...(accent
            ? { backgroundImage: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)" }
            : {}),
        }}
      >
        {word}
      </span>
    </div>
  );
}

/* ════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════ */
function Textdonation() {
  /* IntersectionObserver for scroll-reveal */
  const sectionRef = useRef(null);

  useEffect(() => {
    const tiles = sectionRef.current?.querySelectorAll(".reveal-tile");
    if (!tiles) return;

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("tile-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    tiles.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <style>{`
        .reveal-tile {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.55s cubic-bezier(0.22,1,0.36,1);
        }
        .tile-visible {
          opacity: 1;
          transform: translateY(0);
        }
        .reveal-tile:nth-child(2) { transition-delay: 0.06s; }
        .reveal-tile:nth-child(3) { transition-delay: 0.12s; }
        .reveal-tile:nth-child(4) { transition-delay: 0.18s; }
        @media (prefers-reduced-motion: reduce) {
          .reveal-tile { opacity: 1; transform: none; }
        }
      `}</style>

      <section
        ref={sectionRef}
        className="relative w-full bg-slate-50 py-14 md:py-20 px-5 sm:px-8"
      >
        <div className="relative z-10 max-w-[1280px] mx-auto flex flex-col gap-4 md:gap-5">

          {/* ── Section label ── */}
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
            <Chip
              variant="soft"
              color="primary"
              size="sm"
              sx={{ fontSize: "0.75rem", fontWeight: 600, px: 2 }}
            >
              Who We Are
            </Chip>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
          </div>

          {/* ════════════════════════
              ROW 1 — "Our"
          ════════════════════════ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px] md:auto-rows-[230px]">

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img1} alt="Food donation" className="h-full" tint />
            </div>

            {/* Word: OUR */}
            <div className="reveal-tile col-span-1 flex items-center justify-center bg-white rounded-2xl shadow-sm border border-slate-100 h-full">
              <MissionWord word="Our" />
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img2} alt="WFP field work" className="h-full" />
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img3} alt="Hungry child" className="h-full" tint />
            </div>
          </div>

          {/* ════════════════════════
              ROW 2 — "Mission:"
          ════════════════════════ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px] md:auto-rows-[230px]">

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img4} alt="Join us" className="h-full" />
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img5} alt="Kenya field" className="h-full" tint />
            </div>

            {/* Word: MISSION — spans 2 cols for visual weight */}
            <div className="reveal-tile col-span-2 flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-md h-full relative overflow-hidden">
              {/* subtle grid pattern */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                  backgroundSize: "24px 24px",
                }}
              />
              <span
                className="relative z-10 font-bold text-white leading-none tracking-tight text-center font-serif"
                style={{ fontSize: "clamp(2.25rem, 5vw, 4.75rem)" }}
              >
                Mission:
              </span>
            </div>
          </div>

          {/* ════════════════════════
              ROW 3 — "Nourish"
          ════════════════════════ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px] md:auto-rows-[230px]">

            {/* Word: NOURISH — spans 2 cols */}
            <div className="reveal-tile col-span-2 flex flex-col items-center justify-center gap-3 bg-white rounded-2xl shadow-sm border border-slate-100 h-full px-6">
              <span
                className="font-bold leading-none tracking-tight text-center text-transparent bg-clip-text font-serif"
                style={{
                  fontSize: "clamp(2.25rem, 5vw, 4.75rem)",
                  backgroundImage: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
                }}
              >
                Nourish
              </span>
              <p className="text-slate-500 text-sm text-center leading-relaxed max-w-[240px]">
                Connecting surplus food to families who need it most.
              </p>
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img6} alt="Kids eating" className="h-full" tint />
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img7} alt="Our mission" className="h-full" />
            </div>
          </div>

          {/* ════════════════════════
              ROW 4 — "lives."
          ════════════════════════ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[160px] md:auto-rows-[230px]">

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img8} alt="Helping hand" className="h-full" />
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img9} alt="Community meal" className="h-full" tint />
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img10} alt="Hunger" className="h-full" />
            </div>

            {/* Word: LIVES. — accent gradient */}
            <div className="reveal-tile col-span-1 flex items-center justify-center bg-white rounded-2xl shadow-sm border border-slate-100 h-full">
              <MissionWord word="lives." accent />
            </div>
          </div>

          {/* ════════════════════════
              BOTTOM — extra images + CTA
          ════════════════════════ */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 auto-rows-[180px]">

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img11} alt="Field work" className="h-full" tint />
            </div>

            {/* CTA card */}
            <div className="reveal-tile col-span-1 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-md h-full px-6 text-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }}
              />
              <p className="relative z-10 text-white font-semibold text-base leading-snug">
                Ready to make a difference?
              </p>
              <Button
                component={Link}
                to="/donate"
                size="sm"
                variant="solid"
                endDecorator={<ArrowForwardIcon aria-hidden="true" fontSize="small" />}
                sx={{
                  position: "relative",
                  zIndex: 10,
                  borderRadius: "10px",
                  background: "white",
                  color: "#1d4ed8",
                  fontWeight: 600,
                  px: 2.5,
                  "&:hover": {
                    background: "#eff6ff",
                    boxShadow: "0 6px 18px rgba(0,0,0,0.18)",
                  },
                  transition: "background-color 0.16s ease, box-shadow 0.16s ease",
                }}
              >
                Donate Food
              </Button>
            </div>

            <div className="reveal-tile col-span-1 h-full">
              <ImgTile src={img12} alt="Community" className="h-full" />
            </div>
          </div>

        </div>
      </section>
    </>
  );
}

export default Textdonation;
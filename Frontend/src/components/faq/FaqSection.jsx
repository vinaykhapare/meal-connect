import { useState } from 'react';
import { Link } from 'react-router-dom';
import Chip from '@mui/joy/Chip';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import RestaurantOutlinedIcon from '@mui/icons-material/RestaurantOutlined';
import LocalFloristOutlinedIcon from '@mui/icons-material/LocalFloristOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

const faqs = [
  {
    question: "How does food donation work on MealConnect?",
    answer: "MealConnect makes food donation simple. Restaurants and food businesses can register, list their surplus food, and our platform connects them with nearby NGOs and food banks. We ensure safe food handling and timely pickup/delivery.",
    icon: <RestaurantOutlinedIcon sx={{ fontSize: 18 }} />,
  },
  {
    question: "What types of food can be donated?",
    answer: "We accept non-perishable foods, fresh produce, prepared meals, and packaged foods that are still safe for consumption. All donations must meet food safety guidelines and be within their consumption timeframe.",
    icon: <LocalFloristOutlinedIcon sx={{ fontSize: 18 }} />,
  },
  {
    question: "How do you ensure food safety?",
    answer: "We follow strict food safety protocols. All donors must comply with food safety guidelines, and our NGO partners are trained in proper food handling. We monitor temperature control and delivery timing to maintain food quality.",
    icon: <VerifiedUserOutlinedIcon sx={{ fontSize: 18 }} />,
  },
  {
    question: "Can individuals donate food?",
    answer: "Currently, we primarily work with businesses and organizations to ensure consistent food quality and quantity. However, individuals can support our mission through volunteering or financial contributions.",
    icon: <PersonOutlineOutlinedIcon sx={{ fontSize: 18 }} />,
  },
  {
    question: "How can NGOs partner with MealConnect?",
    answer: "NGOs can apply through our website. We verify credentials, assess food handling capabilities, and provide training. Once approved, NGOs can access our platform to receive food donations.",
    icon: <HandshakeOutlinedIcon sx={{ fontSize: 18 }} />,
  },
  {
    question: "What areas do you currently serve?",
    answer: "We currently operate in major cities across Maharashtra, with plans to expand to other regions. Check our coverage area page for specific locations and expansion updates.",
    icon: <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />,
  },
];

/* ── Single accordion item ── */
function FaqItem({ faq, index, isOpen, onToggle }) {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`
          group relative rounded-2xl border transition-[border-color,box-shadow] duration-200
          ${isOpen
            ? "border-blue-300 bg-white shadow-md shadow-blue-100/60"
            : "border-slate-200 bg-white hover:border-blue-200 hover:shadow-sm"
          }
        `}
      >
        {/* Left accent bar — visible when open */}
        <div
          aria-hidden="true"
          className={`absolute left-0 top-4 bottom-4 w-1 rounded-full transition-opacity duration-200 ${
            isOpen ? "bg-gradient-to-b from-blue-400 to-blue-600 opacity-100" : "opacity-0"
          }`}
        />

        {/* Summary button */}
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full flex items-center gap-4 px-5 sm:px-6 py-4 sm:py-5 pl-6 sm:pl-7 text-left rounded-2xl bg-transparent border-0"
        >
          {/* Icon badge */}
          <span
            aria-hidden="true"
            className={`
              flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center
              transition-[background-color,color,box-shadow] duration-200
              ${isOpen
                ? "bg-blue-600 text-white shadow-sm shadow-blue-200"
                : "bg-blue-50 text-blue-600 group-hover:bg-blue-100"
              }
            `}
          >
            {faq.icon}
          </span>

          {/* Question */}
          <span
            className={`flex-1 text-sm sm:text-base font-semibold leading-snug transition-colors duration-150 ${
              isOpen ? "text-blue-700" : "text-slate-700 group-hover:text-blue-600"
            }`}
          >
            {faq.question}
          </span>

          {/* Toggle icon */}
          <span
            aria-hidden="true"
            className={`
              flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-[background-color,color] duration-200
              ${isOpen
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600"
              }
            `}
          >
            {isOpen ? <RemoveIcon sx={{ fontSize: 16 }} /> : <AddIcon sx={{ fontSize: 16 }} />}
          </span>
        </button>

        {/* Animated answer */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="px-5 sm:px-6 pb-5 pl-6 sm:pl-[4.75rem]">
                <div className="h-px bg-blue-100 mb-4" />
                <p className="text-slate-600 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════
   MAIN COMPONENT
════════════════════════════════ */
function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
      <section className="relative w-full bg-slate-50 py-16 md:py-24 px-5 sm:px-8 border-t border-slate-200/70">

        <div className="relative z-10 max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">

          {/* ── Left: sticky header ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-24 flex flex-col gap-5 w-full lg:w-80 flex-shrink-0"
          >
            <Chip
              variant="soft"
              color="primary"
              size="sm"
              sx={{ fontSize: "0.75rem", fontWeight: 600, px: 2, width: "fit-content" }}
            >
              FAQ
            </Chip>

            <h2 className="text-3xl md:text-5xl font-bold leading-tight text-slate-800 font-serif">
              Questions?{" "}
              <span
                className="italic text-transparent bg-clip-text block"
                style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
              >
                Look here.
              </span>
            </h2>

            <p className="text-slate-500 text-sm leading-relaxed">
              Everything you need to know about donating food and partnering with MealConnect.
            </p>

            {/* Decorative stat */}
            <div className="mt-1 flex flex-col gap-3">
              {[
                { value: "6", label: "Common questions answered" },
                { value: "24h", label: "Average response time" },
              ].map((s) => (
                <div key={s.label} className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl border border-blue-100 shadow-sm">
                  <span
                    className="text-xl font-bold text-transparent bg-clip-text font-serif tabular-nums"
                    style={{ backgroundImage: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
                  >
                    {s.value}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Still have questions CTA */}
            <div className="mt-1 p-5 rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 flex flex-col gap-2">
              <p className="text-sm font-semibold text-slate-700">
                Still have questions?
              </p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Reach out and we&apos;ll get back to you within 24 hours.
              </p>
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white no-underline transition-[box-shadow,transform] duration-150 hover:shadow-md active:scale-[0.98]"
                style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
              >
                Contact Us
              </Link>
            </div>
          </motion.div>

          {/* ── Right: accordion list ── */}
          <div className="flex-1 flex flex-col gap-3 w-full">
            {faqs.map((faq, i) => (
              <FaqItem
                key={i}
                faq={faq}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </div>

        </div>
      </section>
  );
}

export default FaqSection;
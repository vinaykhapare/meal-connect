import RestaurantIcon from '@mui/icons-material/Restaurant';
import VolunteerActivismIcon from '@mui/icons-material/VolunteerActivism';
import PublicIcon from '@mui/icons-material/Public';

const benefits = [
  {
    title: "Reduce Food Waste",
    tag: "Food Waste",
    stat: "1.3B",
    statLabel: "tonnes wasted yearly",
    icon: <RestaurantIcon sx={{ fontSize: 18, fill: '#3B6D11' }} />,
    description:
      "Help tackle one of humanity's most solvable crises. Excess food from your kitchen or business can feed real people instead of filling landfills.",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=80&auto=format&fit=crop",
  },
  {
    title: "Feed the Hungry",
    tag: "Community",
    stat: "3×",
    statLabel: "meals per donation avg.",
    icon: <VolunteerActivismIcon sx={{ fontSize: 18, fill: '#3B6D11' }} />,
    description:
      "One donation, multiplied. Your contribution directly reaches individuals and families experiencing food insecurity in your own community.",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=700&q=80&auto=format&fit=crop",
  },
  {
    title: "Environmental Impact",
    tag: "Environment",
    stat: "8%",
    statLabel: "of global emissions from food waste",
    icon: <PublicIcon sx={{ fontSize: 18, fill: '#3B6D11' }} />,
    description:
      "Food rotting in landfills emits methane — a greenhouse gas far more potent than CO₂. Donating food is one of the highest-impact climate actions you can take.",
    image:
      "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&q=80&auto=format&fit=crop",
  },
];

function FeaturedBenefitCard({ benefit }) {
  return (
    <article
      className="group grid grid-cols-1 md:grid-cols-[1.15fr_1fr] bg-white rounded-2xl overflow-hidden border border-[#e0e0e0] shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#bdd49a] hover:shadow-md"
    >
      <div className="relative h-64 md:h-full md:min-h-[300px] overflow-hidden">
        <img
          src={benefit.image}
          alt={benefit.title}
          className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span
          className="absolute top-4 left-4 text-xs font-semibold text-white px-2.5 py-1 rounded-md"
          style={{ background: "rgba(59,109,17,0.9)" }}
        >
          {benefit.tag}
        </span>
      </div>

      <div className="p-7 sm:p-9 lg:p-10 flex flex-col justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "#EAF3DE" }}
            >
              {benefit.icon}
            </div>
            <span className="text-xs font-semibold" style={{ color: "#3B6D11" }}>
              Core impact
            </span>
          </div>

          <h3
            className="text-2xl sm:text-[1.75rem] font-bold leading-tight mb-3 font-serif"
            style={{ color: "#1a1a1a" }}
          >
            {benefit.title}
          </h3>
          <p className="text-[15px] leading-[1.65]" style={{ color: "#555" }}>
            {benefit.description}
          </p>
        </div>

        <div className="pt-5 border-t border-[#e0e0e0]/80 flex items-baseline gap-3">
          <span
            className="text-4xl font-bold font-serif tabular-nums leading-none"
            style={{ color: "#3B6D11" }}
          >
            {benefit.stat}
          </span>
          <span className="text-sm" style={{ color: "#666" }}>
            {benefit.statLabel}
          </span>
        </div>
      </div>
    </article>
  );
}

function SecondaryBenefitCard({ benefit }) {
  return (
    <article
      className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#e0e0e0] shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#bdd49a] hover:shadow-md"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={benefit.image}
          alt={benefit.title}
          className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <span
          className="absolute top-4 left-4 text-xs font-semibold text-white px-2.5 py-1 rounded-md"
          style={{ background: "rgba(59,109,17,0.9)" }}
        >
          {benefit.tag}
        </span>
      </div>

      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-5">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: "#EAF3DE" }}
            >
              {benefit.icon}
            </div>
            <h3
              className="text-xl font-bold leading-snug font-serif"
              style={{ color: "#1a1a1a" }}
            >
              {benefit.title}
            </h3>
          </div>
          <p className="text-sm leading-[1.65]" style={{ color: "#555" }}>
            {benefit.description}
          </p>
        </div>

        <div className="pt-4 border-t border-[#e0e0e0]/80 flex items-baseline gap-2.5">
          <span
            className="text-3xl font-bold font-serif tabular-nums leading-none"
            style={{ color: "#3B6D11" }}
          >
            {benefit.stat}
          </span>
          <span className="text-xs sm:text-[13px]" style={{ color: "#666" }}>
            {benefit.statLabel}
          </span>
        </div>
      </div>
    </article>
  );
}

function BenefitsSection() {
  const [featured, ...rest] = benefits;

  return (
    <section
      aria-labelledby="benefits-section-title"
      className="font-dm py-16 sm:py-20 lg:py-24 px-5 sm:px-8 border-t border-[#e0e0e0]/60"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Split editorial header */}
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-6 md:gap-10 items-end mb-10 sm:mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span aria-hidden="true" className="w-6 h-[2px] rounded-full" style={{ background: "#3B6D11" }} />
              <p className="text-[13px] font-semibold m-0" style={{ color: "#3B6D11" }}>
                Why it matters
              </p>
            </div>
            <h2
              id="benefits-section-title"
              className="font-serif font-bold text-[clamp(2rem,4vw,3rem)] leading-[1.1] m-0"
              style={{ color: "#1a1a1a" }}
            >
              Every meal saved is a{" "}
              <span className="italic" style={{ color: "#3B6D11" }}>
                world changed
              </span>
            </h2>
          </div>

          <p className="text-[15px] leading-[1.65] m-0 md:text-right md:max-w-sm md:ml-auto" style={{ color: "#666" }}>
            Your food donations create ripples of positive impact — for people,
            for communities, and for the planet we share.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="flex flex-col gap-6">
          <FeaturedBenefitCard benefit={featured} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {rest.map((benefit) => (
              <SecondaryBenefitCard key={benefit.title} benefit={benefit} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;

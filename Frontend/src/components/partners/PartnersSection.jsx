import img1 from "../../assets/ngos/1200x630wa.png";
import img2 from "../../assets/ngos/AkshayaPatra Logo_800X800 px.jpg";
import img3 from "../../assets/ngos/SDLogo1024_New.png";
import img4 from "../../assets/ngos/unnamed.jpg";
import img5 from "../../assets/ngos/th (5).jpeg";

const partners = [
  { name: "Raisin Foundation", logo: img1, link: "#" },
  { name: "Aflere NGO", logo: img2, link: "#" },
  { name: "CREO Foundation", logo: img3, link: "#" },
  { name: "iCare Foundation", logo: img4, link: "#" },
  { name: "Lycetts Trust", logo: img5, link: "#" },
];

const GREEN = '#3B6D11';
const GREEN_LIGHT = '#EAF3DE';

function PartnerCard({ partner }) {
  return (
    <a
      href={partner.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${partner.name}`}
      className="group flex flex-col items-center justify-center gap-3 px-6 py-8 bg-white no-underline transition-colors duration-200 hover:bg-[#EAF3DE]/30"
    >
      <img
        src={partner.logo}
        alt={partner.name}
        className="max-w-full max-h-12 object-contain grayscale opacity-65 transition-[filter,opacity] duration-200 group-hover:grayscale-0 group-hover:opacity-100"
      />
      <p className="text-xs font-medium text-[#666] group-hover:text-[#3B6D11] transition-colors duration-200 m-0 truncate max-w-full">
        {partner.name}
      </p>
    </a>
  );
}

function PartnersSection() {
  return (
    <section
      aria-labelledby="partners-title"
      className="font-dm bg-white py-16 sm:py-20 lg:py-24 px-5 sm:px-8 border-t border-[#e4e4e4]/70"
    >
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-md mb-4"
            style={{ color: GREEN, background: GREEN_LIGHT }}
          >
            Trusted collaborators
          </span>
          <h2
            id="partners-title"
            className="font-serif font-bold text-[clamp(1.9rem,3.8vw,2.75rem)] leading-[1.15] mb-3"
            style={{ color: '#1a1a1a' }}
          >
            Our NGO{' '}
            <span className="italic" style={{ color: GREEN }}>
              Partners
            </span>
          </h2>
          <p className="text-[15px] leading-[1.65] m-0" style={{ color: '#666' }}>
            We collaborate with verified, trusted NGOs to ensure every donation
            reaches the people who need it most.
          </p>
        </div>

        {/* Unified architectural logo grid */}
        <div className="rounded-2xl border border-[#e4e4e4] overflow-hidden bg-[#e4e4e4] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px">
          {partners.map((partner) => (
            <PartnerCard key={partner.name} partner={partner} />
          ))}
        </div>

        {/* Trust strip */}
        <div
          role="list"
          aria-label="Trust indicators"
          className="mt-8 flex items-center justify-center gap-x-8 gap-y-3 flex-wrap"
        >
          {['Verified partners only', 'Real-time coordination', 'Transparent reporting'].map((label) => (
            <div key={label} role="listitem" className="flex items-center gap-2 text-[13px] font-medium" style={{ color: '#666' }}>
              <span aria-hidden="true" className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: GREEN }} />
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PartnersSection;

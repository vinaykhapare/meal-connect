import { useNavigate } from 'react-router-dom';
import BoltIcon from '@mui/icons-material/Bolt';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import TrackChangesOutlinedIcon from '@mui/icons-material/TrackChangesOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const GREEN = '#3B6D11';
const GREEN_LIGHT = '#EAF3DE';

const benefits = [
  { icon: <BoltIcon sx={{ fontSize: 17, color: GREEN }} />, label: 'Real-time donation notifications' },
  { icon: <VerifiedUserOutlinedIcon sx={{ fontSize: 17, color: GREEN }} />, label: 'Verified NGO badge on your profile' },
  { icon: <BarChartOutlinedIcon sx={{ fontSize: 17, color: GREEN }} />, label: 'Analytics & impact dashboard' },
  { icon: <Inventory2OutlinedIcon sx={{ fontSize: 17, color: GREEN }} />, label: 'Direct access to food donations' },
  { icon: <TrackChangesOutlinedIcon sx={{ fontSize: 17, color: GREEN }} />, label: 'Priority support & onboarding' },
  { icon: <HandshakeOutlinedIcon sx={{ fontSize: 17, color: GREEN }} />, label: 'Network with other NGO partners' },
];

const steps = [
  { number: '01', title: 'Apply', desc: 'Submit your NGO registration details online.' },
  { number: '02', title: 'Verify', desc: 'Our team reviews and validates your documents.' },
  { number: '03', title: 'Connect', desc: 'Start receiving donations and making impact.' },
];

function VerifyNGOSection() {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="ngo-section-title"
      className="font-dm py-16 sm:py-20 lg:py-24 px-5 sm:px-8 border-t border-[#e0e0e0]/60"
      style={{ backgroundColor: '#f8f9fa' }}
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Centered section header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span
            className="inline-block text-xs font-semibold px-3 py-1 rounded-md mb-4"
            style={{ color: GREEN, background: GREEN_LIGHT }}
          >
            For NGOs &amp; Partners
          </span>
          <h2
            id="ngo-section-title"
            className="font-serif font-bold text-[clamp(2rem,4vw,3rem)] leading-[1.12] mb-4"
            style={{ color: '#1a1a1a' }}
          >
            Join our verified{' '}
            <span className="italic" style={{ color: GREEN }}>
              partner network
            </span>
          </h2>
          <p className="text-[15px] leading-[1.65] m-0" style={{ color: '#666' }}>
            Get certified as a trusted NGO partner and unlock direct access to food donations,
            real-time alerts, and a dashboard built for impact.
          </p>
        </div>

        {/* Balanced 2-column showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-6 mb-10">
          {/* Primary dark-green CTA card */}
          <div
            className="rounded-2xl p-8 sm:p-10 text-white flex flex-col justify-between gap-8"
            style={{ background: GREEN }}
          >
            <div>
              <div
                className="inline-flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold mb-6"
                style={{ background: 'rgba(255,255,255,0.16)' }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
                NGO Verified Badge
              </div>
              <h3 className="font-serif font-bold text-[clamp(1.6rem,2.8vw,2.2rem)] leading-[1.18] mb-3 text-white">
                Register your NGO.
                <br />
                Start receiving donations.
              </h3>
              <p className="text-[15px] leading-[1.65] max-w-md m-0" style={{ color: 'rgba(255,255,255,0.88)' }}>
                Complete a simple one-time verification process and connect your organisation
                to a steady stream of food donations from donors near you.
              </p>
            </div>

            <div>
              <button
                type="button"
                onClick={() => navigate('/ngo-registration')}
                aria-label="Get verified as an NGO partner"
                className="inline-flex items-center gap-2 bg-white border-0 rounded-xl px-6 py-3.5 text-sm font-semibold transition-[box-shadow,transform] duration-150 hover:shadow-lg active:scale-[0.98]"
                style={{ color: GREEN }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill={GREEN} aria-hidden="true">
                  <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
                </svg>
                Get Verified
                <ArrowForwardIcon aria-hidden="true" sx={{ fontSize: 16 }} />
              </button>
            </div>
          </div>

          {/* Crisp row-divided benefits list */}
          <div className="bg-white rounded-2xl border border-[#e4e4e4] p-7 sm:p-8 flex flex-col justify-between">
            <h3 className="font-serif font-bold text-xl mb-4" style={{ color: '#1a1a1a' }}>
              What you unlock
            </h3>
            <ul role="list" className="list-none m-0 p-0 divide-y divide-[#e4e4e4]/70">
              {benefits.map((b) => (
                <li
                  key={b.label}
                  className="flex items-center gap-3.5 py-3.5 first:pt-1 last:pb-1 text-[14.5px]"
                  style={{ color: '#444' }}
                >
                  <span
                    aria-hidden="true"
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: GREEN_LIGHT }}
                  >
                    {b.icon}
                  </span>
                  <span>{b.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Connected horizontal stepper timeline */}
        <div className="bg-white rounded-2xl border border-[#e4e4e4] p-7 sm:p-9">
          <p className="font-serif font-bold text-lg mb-7 m-0" style={{ color: '#1a1a1a' }}>
            How it works
          </p>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            {/* Horizontal connecting rule on desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-12 right-12 h-px"
              style={{ background: '#e4e4e4' }}
            />

            {steps.map((step) => (
              <div key={step.number} className="relative flex md:flex-col items-start gap-4">
                <div
                  className="relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-serif font-bold text-sm tabular-nums flex-shrink-0 border border-[#bdd49a]"
                  style={{ background: GREEN_LIGHT, color: GREEN }}
                >
                  {step.number}
                </div>
                <div>
                  <h4 className="font-serif font-bold text-lg mb-1 m-0" style={{ color: '#1a1a1a' }}>
                    {step.title}
                  </h4>
                  <p className="text-sm leading-relaxed m-0 max-w-xs" style={{ color: '#666' }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default VerifyNGOSection;

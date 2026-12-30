import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import Chip from '@mui/joy/Chip';
import PersonIcon from '@mui/icons-material/Person';
import BusinessIcon from '@mui/icons-material/Business';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LockIcon from '@mui/icons-material/Lock';

const loginOptions = [
  {
    id: 'user',
    label: 'User Login',
    description: 'Donate food and track your impact',
    icon: <PersonIcon sx={{ fontSize: 22 }} />,
    route: '/user-login',
    accent: 'from-blue-500 to-blue-700',
    arrowHover: 'group-hover:bg-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    iconColor: '#3b82f6',
    hoverBorder: 'hover:border-blue-300',
    tag: 'Donor',
    tagColor: 'primary',
  },
  {
    id: 'ngo',
    label: 'NGO Login',
    description: 'Receive donations and manage distributions',
    icon: <BusinessIcon sx={{ fontSize: 22 }} />,
    route: '/ngo-login',
    accent: 'from-emerald-500 to-green-700',
    arrowHover: 'group-hover:bg-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    iconColor: '#10b981',
    hoverBorder: 'hover:border-emerald-300',
    tag: 'Organisation',
    tagColor: 'success',
  },
  {
    id: 'admin',
    label: 'Admin Login',
    description: 'Manage platform, users and NGO approvals',
    icon: <AdminPanelSettingsIcon sx={{ fontSize: 22 }} />,
    route: '/admin/login',
    accent: 'from-slate-600 to-slate-800',
    arrowHover: 'group-hover:bg-slate-700',
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    iconColor: '#475569',
    hoverBorder: 'hover:border-slate-400',
    tag: 'Admin',
    tagColor: 'neutral',
  },
];

/* ── Login option card ── */
function LoginCard({ option, index, onClick }) {
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.08 + index * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.985 }}
      onClick={onClick}
      className={`
        w-full flex items-center gap-4 px-5 py-4 rounded-2xl
        bg-white border ${option.border} ${option.hoverBorder}
        shadow-sm hover:shadow-md transition-[border-color,box-shadow] duration-150
        text-left group cursor-pointer
      `}
    >
      {/* Icon tile */}
      <div
        aria-hidden="true"
        className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${option.bg}`}
        style={{ color: option.iconColor }}
      >
        {option.icon}
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-sm font-semibold text-slate-800">
            {option.label}
          </span>
          <Chip
            size="sm"
            color={option.tagColor}
            variant="soft"
            sx={{ fontSize: '0.6875rem', fontWeight: 600, px: 1, height: 20 }}
          >
            {option.tag}
          </Chip>
        </div>
        <p className="text-xs text-slate-500 leading-snug">
          {option.description}
        </p>
      </div>

      {/* Arrow */}
      <div
        aria-hidden="true"
        className={`
          w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0
          bg-slate-100 text-slate-400
          ${option.arrowHover}
          group-hover:text-white transition-[background-color,color] duration-150
        `}
      >
        <ArrowForwardIcon sx={{ fontSize: 15 }} />
      </div>
    </motion.button>
  );
}

/* ════════════════════════════════
   MAIN COMPONENT
════════════════════════════════ */
const LoginSelector = () => {
  const navigate = useNavigate();

  return (
      <div className="relative min-h-screen bg-slate-50 flex items-center justify-center px-4 py-12">

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-md"
        >
          {/* ── Card ── */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-blue-100/30 overflow-hidden">

            {/* Header gradient bar */}
            <div
              className="h-1.5 w-full"
              style={{ background: 'linear-gradient(90deg, #3b82f6, #10b981, #475569)' }}
            />

            <div className="px-6 sm:px-8 py-8">

              {/* Top icon + heading */}
              <div className="flex flex-col items-center gap-3 mb-8 text-center">
                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-md"
                  style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}
                >
                  <LockIcon sx={{ color: 'white', fontSize: 22 }} />
                </div>

                <div>
                  <Chip
                    variant="soft"
                    color="primary"
                    size="sm"
                    sx={{ fontSize: '0.7rem', fontWeight: 600, mb: 1 }}
                  >
                    Account access
                  </Chip>
                  <h1 className="text-2xl font-bold text-slate-800 leading-tight font-serif">
                    Choose{' '}
                    <span
                      className="italic text-transparent bg-clip-text"
                      style={{ backgroundImage: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}
                    >
                      Login Type
                    </span>
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    Select your account type to continue
                  </p>
                </div>
              </div>

              {/* ── Login option cards ── */}
              <div className="flex flex-col gap-3">
                {loginOptions.map((option, i) => (
                  <LoginCard
                    key={option.id}
                    option={option}
                    index={i}
                    onClick={() => navigate(option.route)}
                  />
                ))}
              </div>

              {/* ── Bottom register nudge ── */}
              <p className="text-center text-xs text-slate-500 mt-6">
                New here?{' '}
                <Link
                  to="/signup"
                  className="text-blue-500 font-semibold hover:text-blue-700 no-underline transition-colors"
                >
                  Create an account
                </Link>
              </p>

            </div>
          </div>

          {/* ── Trust line below card ── */}
          <div className="flex items-center justify-center gap-2 mt-5">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-green-400" />
            <p className="text-xs text-slate-500">
              Secure login · MealConnect Platform
            </p>
          </div>

        </motion.div>
      </div>
  );
};

export default LoginSelector;
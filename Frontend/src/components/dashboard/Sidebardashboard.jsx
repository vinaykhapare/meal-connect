import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

// MUI Joy
import Chip from "@mui/joy/Chip";
import Divider from "@mui/joy/Divider";

// Icons
import PersonIcon from "@mui/icons-material/Person";
import BarChartIcon from "@mui/icons-material/BarChart";
import TableChartIcon from "@mui/icons-material/TableChart";
import HistoryIcon from "@mui/icons-material/History";
import LogoutIcon from "@mui/icons-material/Logout";
import DashboardIcon from "@mui/icons-material/Dashboard";

const menuItems = [
  {
    id: "profile",
    label: "Profile",
    icon: <PersonIcon sx={{ fontSize: 18 }} />,
    description: "Your account details",
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: <BarChartIcon sx={{ fontSize: 18 }} />,
    description: "Donation insights",
  },
  {
    id: "inaction",
    label: "In Action",
    icon: <TableChartIcon sx={{ fontSize: 18 }} />,
    description: "Active donations",
  },
  {
    id: "history",
    label: "History",
    icon: <HistoryIcon sx={{ fontSize: 18 }} />,
    description: "Past donations",
  },
];

/* ── Single desktop nav item ── */
function NavItem({ item, active, onClick }) {
  return (
    <button
      type="button"
      onClick={() => onClick(item.id)}
      aria-current={active ? "page" : undefined}
      className={`
        relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl
        text-left transition-[background-color,color,box-shadow] duration-150 group
        ${active
          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-sm shadow-blue-200'
          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
        }
      `}
    >
      {/* Icon */}
      <span aria-hidden="true" className={`flex-shrink-0 flex items-center justify-center w-5 h-5 transition-colors ${active ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'}`}>
        {item.icon}
      </span>

      {/* Label + description */}
      <div className="flex flex-col min-w-0">
        <span className={`text-sm font-medium leading-tight ${active ? 'text-white' : 'text-slate-700'}`}>
          {item.label}
        </span>
        <span className={`text-[11px] leading-tight truncate mt-0.5 ${active ? 'text-blue-100' : 'text-slate-400'}`}>
          {item.description}
        </span>
      </div>

      {/* Active dot */}
      {active && (
        <span aria-hidden="true" className="ml-auto w-1.5 h-1.5 rounded-full bg-white/75 flex-shrink-0" />
      )}
    </button>
  );
}

/* ════════════════════════════════
   MAIN COMPONENT
════════════════════════════════ */
function Sidebardashboard({ activeTab, onTabChange }) {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <>
      {/* ── Mobile horizontal navigation bar ── */}
      <nav
        aria-label="Dashboard sections"
        className="md:hidden w-full bg-white border-b border-slate-100 px-3 py-2 flex items-center gap-1.5 overflow-x-auto mc-scroll"
      >
        {menuItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              aria-current={active ? "page" : undefined}
              className={`flex items-center gap-1.5 px-3 min-h-[40px] rounded-lg text-xs font-medium whitespace-nowrap flex-shrink-0 transition-[background-color,color] duration-150 ${
                active
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-sm'
                  : 'text-slate-600 bg-slate-50 hover:bg-slate-100'
              }`}
            >
              <span aria-hidden="true" className="flex items-center">{item.icon}</span>
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* ── Desktop sidebar ── */}
      <aside className="hidden md:flex relative flex-col w-64 min-h-screen bg-white border-r border-slate-100 shadow-sm">
        {/* ── Brand header ── */}
        <div className="flex flex-col items-center gap-1.5 px-5 pt-7 pb-5">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm mb-1"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}
          >
            <DashboardIcon sx={{ color: 'white', fontSize: 20 }} />
          </div>
          <h2 className="text-base font-bold text-slate-800 tracking-tight font-serif">
            Dashboard
          </h2>
          <Chip
            variant="soft"
            color="primary"
            size="sm"
            sx={{ fontSize: '0.7rem', fontWeight: 500, px: 1.5 }}
          >
            Donor Portal
          </Chip>
        </div>

        <Divider sx={{ mx: 2, borderColor: 'rgba(148,163,184,0.2)' }} />

        {/* ── Nav items ── */}
        <nav aria-label="Dashboard sections" className="flex-1 flex flex-col gap-1 px-3 py-4 overflow-y-auto mc-scroll">
          {menuItems.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              active={activeTab === item.id}
              onClick={onTabChange}
            />
          ))}
        </nav>

        <Divider sx={{ mx: 2, borderColor: 'rgba(148,163,184,0.2)' }} />

        {/* ── User footer ── */}
        <div className="px-3 py-4 flex flex-col gap-2">
          {/* User pill */}
          {user && (
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-slate-50 border border-slate-100 mb-1">
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold text-white flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}
              >
                {initials}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-700 truncate">
                  {user.name}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {user.email}
                </p>
              </div>
            </div>
          )}

          {/* Logout button */}
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl
              text-red-500 hover:text-red-600 hover:bg-red-50
              border border-transparent hover:border-red-100
              transition-[background-color,color,border-color] duration-150"
          >
            <LogoutIcon aria-hidden="true" sx={{ fontSize: 17 }} className="flex-shrink-0" />
            <span className="text-sm font-medium">
              Logout
            </span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebardashboard;
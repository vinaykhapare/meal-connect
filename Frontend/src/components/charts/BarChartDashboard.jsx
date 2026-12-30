import { useState, useEffect, useMemo } from 'react';
import { BarChart } from '@mui/x-charts/BarChart';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { API_ORIGIN } from '../../services/apiBase';

// MUI Joy
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import CircularProgress from '@mui/joy/CircularProgress';
import Chip from '@mui/joy/Chip';

// Icons
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ElectricBoltIcon from '@mui/icons-material/ElectricBolt';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import BarChartIcon from '@mui/icons-material/BarChart';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const valueFormatter = (value) => `${value} servings`;

/* ── Stat card ── */
function StatCard({ title, value, subtitle, trend, icon, color, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md
        hover:border-blue-100 transition-[box-shadow,border-color] duration-200 overflow-hidden"
    >
      {/* Top accent */}
      <div className="h-1 w-full" style={{ background: color }} />

      <div className="px-5 py-5 flex flex-col gap-3">
        {/* Icon + value row */}
        <div className="flex items-start justify-between gap-2">
          <div
            aria-hidden="true"
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${color}18` }}
          >
            <span style={{ color }}>{icon}</span>
          </div>
          <p className="text-3xl font-bold text-slate-800 leading-none text-right font-serif tabular-nums">
            {value}
          </p>
        </div>

        {/* Labels */}
        <div>
          <p className="text-sm font-semibold text-slate-700 mb-0.5">
            {title}
          </p>
          <p className="text-xs text-slate-500 leading-snug">
            {subtitle}
          </p>
        </div>

        {/* Trend chip */}
        <div className="flex items-center gap-1.5">
          <TrendingUpIcon aria-hidden="true" sx={{ fontSize: 14, color: '#22c55e' }} />
          <span className="text-xs font-medium text-green-500">
            {trend}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ════════════════════════════════
   MAIN COMPONENT
════════════════════════════════ */
function BarChartDashboard() {
  const { user } = useAuth();
  const [timeFilter, setTimeFilter] = useState('daily');
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [analyticsData, setAnalyticsData] = useState({
    totalDonations: 0,
    distributionData: [],
    impactMetrics: { plasticAvoided: 0, energySaved: 0, waterSaved: 0 },
  });

  const statsCards = useMemo(() => [
    {
      title:    "Food Donations",
      value:    analyticsData.totalDonations.toLocaleString(),
      subtitle: "Total donation events created",
      icon:     <RestaurantIcon sx={{ fontSize: 22 }} />,
      trend:    "Across all time",
      color:    "#3b82f6",
    },
    {
      title:    "Energy Saved",
      value:    analyticsData.impactMetrics.energySaved.toLocaleString(),
      subtitle: "kWh of electricity saved",
      icon:     <ElectricBoltIcon sx={{ fontSize: 22 }} />,
      trend:    "Via food waste reduction",
      color:    "#f59e0b",
    },
    {
      title:    "Water Saved",
      value:    analyticsData.impactMetrics.waterSaved.toLocaleString(),
      subtitle: "Gallons of water conserved",
      icon:     <WaterDropIcon sx={{ fontSize: 22 }} />,
      trend:    "Through efficient distribution",
      color:    "#06b6d4",
    },
  ], [analyticsData.totalDonations, analyticsData.impactMetrics]);

  useEffect(() => {
    let isMounted = true;
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem('token');
        const response = await fetch(
          `${API_ORIGIN}/api/analytics/distribution?period=${timeFilter}`,
          { headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' } }
        );
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Failed to fetch analytics');
        if (isMounted && data.success) setAnalyticsData(data.data);
      } catch (err) {
        if (isMounted) setError(err.message || 'Failed to fetch analytics data');
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    if (user) fetchAnalytics();
    return () => { isMounted = false; };
  }, [timeFilter, user]);

  /* ── Not logged in ── */
  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
          <BarChartIcon sx={{ color: '#3b82f6', fontSize: 24 }} />
        </div>
        <p className="text-slate-500 text-sm font-medium"
          style={{ fontFamily: "'Sora', sans-serif" }}>
          Please log in to view analytics
        </p>
      </div>
    );
  }

  /* ── Loading ── */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-4">
        <CircularProgress color="primary" size="lg" />
        <p className="text-sm text-slate-500">
          Loading analytics…
        </p>
      </div>
    );
  }

  /* ── Error ── */
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center">
          <ErrorOutlineIcon sx={{ color: '#ef4444', fontSize: 24 }} />
        </div>
        <p className="text-red-400 text-sm font-medium text-center max-w-xs"
          style={{ fontFamily: "'Sora', sans-serif" }}>
          {error}
        </p>
        <button
          onClick={() => setError(null)}
          className="text-xs text-blue-500 hover:text-blue-700 underline"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          Try again
        </button>
      </div>
    );
  }

  return (
      <div className="flex flex-col gap-6 p-6 max-md:p-4">

        {/* ── Page header ── */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-slate-800 leading-tight font-serif">
                Analytics
              </h2>
              <Chip
                variant="soft" color="primary" size="sm"
                sx={{ fontSize: '0.75rem', fontWeight: 600 }}
              >
                Live
              </Chip>
            </div>
            <p className="text-sm text-slate-500">
              Your donation impact at a glance
            </p>
          </div>
        </div>

        {/* ── Stats grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {statsCards.map((card, i) => (
            <StatCard key={i} {...card} index={i} />
          ))}
        </div>

        {/* ── Chart card ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
        >
          {/* Chart header */}
          <div className="flex items-center justify-between flex-wrap gap-3 px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div aria-hidden="true" className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)' }}>
                <BarChartIcon sx={{ color: 'white', fontSize: 17 }} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Food Distribution Trends
                </p>
                <p className="text-xs text-slate-400">
                  Received vs Distributed
                </p>
              </div>
            </div>

            {/* Time filter */}
            <Select
              value={timeFilter}
              onChange={(_, value) => setTimeFilter(value)}
              size="sm"
              sx={{
                borderRadius: '10px',
                fontSize: '0.8rem',
                fontWeight: 600,
                minWidth: 112,
                '--Select-focusedThickness': '2px',
              }}
            >
              <Option value="daily">Daily</Option>
              <Option value="monthly">Monthly</Option>
              <Option value="yearly">Yearly</Option>
            </Select>
          </div>

          {/* Chart body */}
          <div className="px-4 py-4">
            {analyticsData.distributionData.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-64 gap-3">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center">
                  <BarChartIcon sx={{ color: '#94a3b8', fontSize: 24 }} />
                </div>
                <p className="text-slate-400 text-sm"
                  style={{ fontFamily: "'Sora', sans-serif" }}>
                  No distribution data for this period
                </p>
              </div>
            ) : (
              <BarChart
                dataset={analyticsData.distributionData}
                xAxis={[{
                  scaleType: 'band',
                  dataKey: 'date',
                  tickLabelStyle: { fill: '#94a3b8', fontSize: 11 },
                }]}
                series={[
                  {
                    dataKey: 'received',
                    label: 'Food Received',
                    valueFormatter,
                    color: '#bfdbfe',
                  },
                  {
                    dataKey: 'distributed',
                    label: 'Food Distributed',
                    valueFormatter,
                    color: '#3b82f6',
                  },
                ]}
                height={360}
                slotProps={{
                  legend: {
                    direction: 'row',
                    position: { vertical: 'top', horizontal: 'right' },
                    padding: 0,
                    labelStyle: { fontSize: 11, fill: '#64748b' },
                  },
                }}
                sx={{
                  '& .MuiBarElement-root': { rx: 4 },
                  '& .MuiChartsAxis-line':  { stroke: '#e2e8f0' },
                  '& .MuiChartsAxis-tick':  { stroke: '#e2e8f0' },
                  '& .MuiChartsGrid-line':  { stroke: '#f1f5f9', strokeDasharray: '4 4' },
                }}
              />
            )}
          </div>
        </motion.div>

      </div>
  );
}

export default BarChartDashboard;
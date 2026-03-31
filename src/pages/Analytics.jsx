import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend
} from "recharts";
import {
  FiActivity, FiTrendingUp, FiAlertCircle, FiCheckCircle,
  FiClock, FiZap, FiUsers, FiBarChart2
} from "react-icons/fi";
import { useStore } from "../store/useStore";

// ─── Data ─────────────────────────────────────────────────────────────────────
const velocityData = [
  { month: "Oct", completed: 4,  planned: 6  },
  { month: "Nov", completed: 7,  planned: 8  },
  { month: "Dec", completed: 5,  planned: 7  },
  { month: "Jan", completed: 9,  planned: 10 },
  { month: "Feb", completed: 11, planned: 12 },
  { month: "Mar", completed: 8,  planned: 9  },
];

const burndownData = [
  { day: "D1",  remaining: 40, ideal: 40 },
  { day: "D5",  remaining: 34, ideal: 32 },
  { day: "D10", remaining: 28, ideal: 24 },
  { day: "D15", remaining: 22, ideal: 16 },
  { day: "D20", remaining: 15, ideal: 8  },
  { day: "D25", remaining: 6,  ideal: 0  },
];

const radarData = [
  { subject: "Design",    A: 88 },
  { subject: "Dev",       A: 74 },
  { subject: "QA",        A: 92 },
  { subject: "DevOps",    A: 65 },
  { subject: "Planning",  A: 80 },
  { subject: "Review",    A: 70 },
];

const DONUT_COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444"];
const STATUS_LABELS = ["Done", "In Progress", "Todo", "Overdue"];

// ─── Reusable Components ───────────────────────────────────────────────────────
const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const cardAnim = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.4 } } };

function ChartCard({ title, subtitle, children, className = "" }) {
  return (
    <motion.div
      variants={cardAnim}
      className={`bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 rounded-[28px] p-7 flex flex-col gap-5 shadow-sm hover:border-indigo-500/20 transition-all duration-300 ${className}`}
    >
      <div>
        <h3 className="text-base font-black text-gray-900 dark:text-white tracking-tight">{title}</h3>
        {subtitle && <p className="text-[11px] font-medium text-gray-400 mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </motion.div>
  );
}

function KpiCard({ icon: Icon, label, value, trend, color, bg }) {
  return (
    <motion.div
      variants={cardAnim}
      className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 rounded-[24px] p-6 flex items-center gap-5 shadow-sm hover:shadow-md hover:border-indigo-500/20 transition-all"
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${bg}`}>
        <Icon size={22} className={color} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{label}</p>
        <p className="text-3xl font-black text-gray-900 dark:text-white leading-none">{value}</p>
      </div>
      {trend && (
        <span className="text-[11px] font-black text-emerald-500 bg-emerald-500/10 px-2.5 py-1.5 rounded-xl shrink-0">
          {trend}
        </span>
      )}
    </motion.div>
  );
}

// ─── Custom Tooltip ────────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-900 dark:bg-[#0D0D12] border border-white/10 rounded-2xl px-4 py-3 shadow-2xl text-xs">
      <p className="text-gray-400 font-bold mb-2 uppercase tracking-wider">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="font-black" style={{ color: p.color }}>{p.name}: <span className="text-white">{p.value}</span></p>
      ))}
    </div>
  );
};

// ─── Main Component ──────────────────────────────────────────────────────────
export default function Analytics() {
  const { tasks, projects, users } = useStore();
  const [activeDonutIdx, setActiveDonutIdx] = useState(null);

  // ── Derived KPIs ──
  const done      = tasks.filter(t => t.status === "Done").length;
  const inProg    = tasks.filter(t => t.status === "In Progress").length;
  const todo      = tasks.filter(t => t.status === "Todo").length;
  const overdue   = tasks.filter(t => t.status === "Overdue").length;
  const total     = tasks.length || 1;
  const completion = Math.round((done / total) * 100);
  const activeProjs = projects.filter(p => p.status === "Active").length;
  const avgProgress = Math.round(projects.reduce((a, p) => a + p.progress, 0) / (projects.length || 1));

  // ── Donut data derived from store ──
  const donutData = [
    { name: "Done",        value: done   || 2  },
    { name: "In Progress", value: inProg || 6  },
    { name: "Todo",        value: todo   || 9  },
    { name: "Overdue",     value: overdue|| 1  },
  ];

  // ── Project bar data ──
  const projectBar = projects.slice(0, 5).map(p => ({
    name: p.name.length > 14 ? p.name.slice(0, 14) + "…" : p.name,
    Progress: p.progress,
    Target: 100,
  }));

  // ── Team workload ──
  const workloadData = users.slice(0, 6).map(u => ({
    name: u.avatar,
    full: u.name,
    Assigned: tasks.filter(t => t.assignedTo === u.id).length,
    Completed: tasks.filter(t => t.assignedTo === u.id && t.status === "Done").length,
  }));

  return (
    <div className="w-full flex flex-col pt-4 pb-16">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <FiBarChart2 size={18} className="text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white">Project Analytics</h1>
        </div>
        <p className="text-sm text-gray-400 font-medium pl-11">Power BI-style intelligence · Real-time data · {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
      </div>

      <motion.div initial="hidden" animate="show" variants={container} className="flex flex-col gap-8">

        {/* ── KPI Row ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          <KpiCard icon={FiCheckCircle} label="Completed" value={done}        trend="+3 this wk" color="text-indigo-500" bg="bg-indigo-500/10" />
          <KpiCard icon={FiActivity}    label="In Progress" value={inProg}     trend="Active"    color="text-amber-500"  bg="bg-amber-500/10"  />
          <KpiCard icon={FiClock}       label="Todo"        value={todo}                         color="text-sky-500"    bg="bg-sky-500/10"    />
          <KpiCard icon={FiAlertCircle} label="Avg Progress" value={`${avgProgress}%`}            color="text-emerald-500" bg="bg-emerald-500/10" />
        </div>

        {/* ── Row 2: Area + Donut ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sprint Velocity */}
          <ChartCard title="Sprint Velocity" subtitle="Planned vs Completed tasks per month" className="lg:col-span-2">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={velocityData} margin={{ top: 4, right: 20, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="gradCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#6366f1" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}    />
                  </linearGradient>
                  <linearGradient id="gradPlanned" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#10b981" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}   />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 700 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, fontWeight: 700 }} />
                <Area type="monotone" dataKey="planned"   name="Planned"   stroke="#10b981" strokeWidth={2} fill="url(#gradPlanned)"   dot={false} />
                <Area type="monotone" dataKey="completed" name="Completed" stroke="#6366f1" strokeWidth={2.5} fill="url(#gradCompleted)" dot={{ fill: "#6366f1", r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Task Status Donut */}
          <ChartCard title="Task Status" subtitle="Distribution across all tasks">
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <ResponsiveContainer width={200} height={200}>
                  <PieChart>
                    <Pie
                      data={donutData}
                      cx="50%" cy="50%"
                      innerRadius={58} outerRadius={88}
                      paddingAngle={3}
                      dataKey="value"
                      onMouseEnter={(_, idx) => setActiveDonutIdx(idx)}
                      onMouseLeave={() => setActiveDonutIdx(null)}
                    >
                      {donutData.map((entry, idx) => (
                        <Cell
                          key={idx}
                          fill={DONUT_COLORS[idx]}
                          opacity={activeDonutIdx === null || activeDonutIdx === idx ? 1 : 0.4}
                          stroke="none"
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-black text-gray-900 dark:text-white">{completion}%</span>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Done</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 w-full">
                {donutData.map((d, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: DONUT_COLORS[i] }} />
                    <span className="text-[11px] text-gray-500 dark:text-gray-400 font-bold truncate">{STATUS_LABELS[i]}</span>
                    <span className="text-[11px] font-black text-gray-900 dark:text-white ml-auto">{d.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </ChartCard>
        </div>

        {/* ── Row 3: Project Bar + Burndown ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Progress */}
          <ChartCard title="Project Progress" subtitle="% completion by initiative">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={projectBar} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 700 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 700 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Target"   fill="rgba(99,102,241,0.08)" radius={[0, 6, 6, 0]} barSize={16} />
                <Bar dataKey="Progress" fill="#6366f1"               radius={[0, 6, 6, 0]} barSize={16}>
                  {projectBar.map((_, idx) => (
                    <Cell key={idx} fill={`hsl(${240 + idx * 15}, 80%, ${60 - idx * 3}%)`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Sprint Burndown */}
          <ChartCard title="Sprint Burndown" subtitle="Remaining tasks vs ideal trendline">
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={burndownData} margin={{ top: 4, right: 10, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="gradBurndown" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor="#f59e0b" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}    />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 700 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 700 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, fontWeight: 700 }} />
                <Area type="monotone" dataKey="ideal"     name="Ideal"     stroke="#6366f1" strokeWidth={1.5} strokeDasharray="5 4" fill="none" dot={false} />
                <Area type="monotone" dataKey="remaining" name="Remaining" stroke="#f59e0b" strokeWidth={2.5} fill="url(#gradBurndown)" dot={{ fill: "#f59e0b", r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ── Row 4: Team Workload + Radar ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Team Workload Bar */}
          <ChartCard title="Team Workload" subtitle="Tasks assigned vs completed per member" className="lg:col-span-2">
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={workloadData} margin={{ top: 4, right: 20, bottom: 0, left: -20 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 13, fill: "#6b7280", fontWeight: 900 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis tick={{ fontSize: 11, fill: "#6b7280", fontWeight: 700 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, fontWeight: 700 }} />
                <Bar dataKey="Assigned"  name="Assigned"  fill="rgba(99,102,241,0.2)" radius={[6, 6, 0, 0]} barSize={22} />
                <Bar dataKey="Completed" name="Completed" fill="#6366f1"               radius={[6, 6, 0, 0]} barSize={22} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Team Radar */}
          <ChartCard title="Skill Matrix" subtitle="Team capability heatmap across disciplines">
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart cx="50%" cy="50%" outerRadius={85} data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.06)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: "#9ca3af", fontWeight: 700 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* ── Row 5: Summary KPI Strip ── */}
        <motion.div variants={cardAnim} className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { label: "Active Projects",  value: activeProjs,       icon: FiZap,       color: "text-indigo-400", bg: "bg-indigo-500/10" },
            { label: "Team Members",     value: users.length,       icon: FiUsers,     color: "text-emerald-400", bg: "bg-emerald-500/10" },
            { label: "Velocity Score",   value: "88.4",             icon: FiTrendingUp,color: "text-pink-400",   bg: "bg-pink-500/10" },
            { label: "Sprint Remaining", value: `${burndownData[burndownData.length-1].remaining}`, icon: FiClock, color: "text-amber-400", bg: "bg-amber-500/10" },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 rounded-[24px] p-6 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
                <Icon size={20} className={color} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{label}</p>
                <p className="text-2xl font-black text-gray-900 dark:text-white">{value}</p>
              </div>
            </div>
          ))}
        </motion.div>

      </motion.div>
    </div>
  );
}

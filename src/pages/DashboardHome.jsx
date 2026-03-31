import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import StatCard from "../components/StatCard";
import ActivityItem from "../components/ActivityItem";
import { 
  BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area 
} from "recharts";
import { FiFolder, FiCheckCircle, FiUsers, FiActivity, FiArrowRight } from "react-icons/fi";

const mockTaskTrend = [
  { day: 'Mon', completed: 5, pending: 3 },
  { day: 'Tue', completed: 6, pending: 4 },
  { day: 'Wed', completed: 4, pending: 5 },
  { day: 'Thu', completed: 7, pending: 3 },
  { day: 'Fri', completed: 8, pending: 2 },
  { day: 'Sat', completed: 9, pending: 1 },
  { day: 'Sun', completed: 10, pending: 2 },
];

export default function DashboardHome() {
  const { projects, tasks, users, activities, isDarkMode } = useStore();

  const totalProjects = projects.length;
  const activeTasks = tasks.filter(t => t.status !== 'Done').length;
  const completedTasks = tasks.filter(t => t.status === 'Done').length;
  const teamMembers = users.length;

  const projectChartData = projects.map(p => ({
    name: p.name.split(' ')[0], 
    progress: p.progress 
  }));

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const chartTheme = {
    grid: isDarkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
    text: isDarkMode ? "#6b7280" : "#94a3b8",
    tooltipBg: isDarkMode ? "#1f2937" : "#ffffff",
    tooltipBorder: isDarkMode ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)",
    tooltipText: isDarkMode ? "#ffffff" : "#1e293b"
  };

  return (
    <motion.div initial="hidden" animate="show" variants={container} className="w-full h-full flex flex-col pt-4 gap-8">
      <motion.div variants={item} className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-2 leading-tight">
            Welcome back, <span className="text-indigo-600 dark:text-indigo-400">Alice</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium">Enterprise intelligence overview for your workspace.</p>
        </div>
      </motion.div>

      {/* STATS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={item}><StatCard title="Total Projects" value={totalProjects} icon={<FiFolder size={18} className="text-indigo-600 dark:text-indigo-400"/>} trend="+2 this month" /></motion.div>
        <motion.div variants={item}><StatCard title="Active Tasks" value={activeTasks} icon={<FiActivity size={18} className="text-amber-500"/>} trend="-5 from last week" /></motion.div>
        <motion.div variants={item}><StatCard title="Completed Tasks" value={completedTasks} icon={<FiCheckCircle size={18} className="text-emerald-500"/>} trend="+12 this week" /></motion.div>
        <motion.div variants={item}><StatCard title="Team Members" value={teamMembers} icon={<FiUsers size={18} className="text-pink-500"/>} trend="Stable" /></motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
        {/* CHARTS CONTAINER */}
        <motion.div variants={item} className="lg:col-span-8 flex flex-col gap-8">
          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 p-8 rounded-[32px] shadow-sm dark:shadow-2xl flex flex-col gap-8 group hover:border-indigo-500/20 dark:hover:border-white/10 transition-all">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-white tracking-tight">System Velocity</h3>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Throughput analysis</p>
              </div>
              <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-1.5 rounded-full border border-indigo-100 dark:border-indigo-500/20 uppercase tracking-widest">Live Flow</span>
            </div>
            
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockTaskTrend} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartTheme.grid} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: chartTheme.text, fontSize: 10, fontWeight: 700}} dy={15} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: chartTheme.tooltipBg, border: `1px solid ${chartTheme.tooltipBorder}`, borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)', padding: '12px 16px' }}
                    itemStyle={{ color: chartTheme.tooltipText, fontSize: '11px', fontWeight: 800, textTransform: 'uppercase' }}
                  />
                  <Area type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={4} fillOpacity={1} fill="url(#colorCompleted)" />
                  <Area type="monotone" dataKey="pending" stroke="#6366f1" strokeWidth={4} fillOpacity={1} fill="url(#colorPending)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 p-8 rounded-[32px] shadow-sm dark:shadow-xl hover:border-indigo-500/20 dark:hover:border-white/10 transition-all">
              <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-8">Project Load Distribution</h3>
              <div className="h-44 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={projectChartData}>
                    <defs>
                      <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity={1}/>
                        <stop offset="100%" stopColor="#4f46e5" stopOpacity={1}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: chartTheme.text, fontSize: 9, fontWeight: 700}} dy={10} />
                    <Tooltip cursor={{fill: isDarkMode ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)'}} contentStyle={{ backgroundColor: chartTheme.tooltipBg, border: 'none', borderRadius: '12px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}/>
                    <Bar dataKey="progress" radius={[6, 6, 6, 6]} fill="url(#colorBar)" barSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Active Projects Quick List */}
            <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 p-8 rounded-[32px] shadow-sm dark:shadow-xl overflow-hidden hover:border-indigo-500/20 dark:hover:border-white/10 transition-all flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest">Strategic Items</h3>
                <FiArrowRight size={14} className="text-gray-400 cursor-pointer hover:text-indigo-600 transition-colors" />
              </div>
              <div className="flex flex-col gap-5 overflow-y-auto custom-scrollbar pr-2 h-44">
                {projects.filter(p => p.status === 'Active' || p.status === 'In Progress').map(p => (
                  <div key={p.id} className="flex justify-between items-center group cursor-pointer">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-700 dark:text-gray-200 group-hover:text-indigo-600 dark:group-hover:text-white transition-colors">{p.name}</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{p.endDate || 'No Date'}</span>
                    </div>
                    <span className="text-[10px] font-black text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-1 rounded-lg border border-indigo-100 dark:border-indigo-500/20">
                      {p.progress}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* RECENT ACTIVITY & WORKLOAD SIDEBAR */}
        <motion.div variants={item} className="lg:col-span-4 flex flex-col gap-8">
          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 p-8 rounded-[32px] shadow-sm dark:shadow-2xl flex-1 hover:border-indigo-500/20 dark:hover:border-white/10 transition-all flex flex-col">
            <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-8 flex items-center justify-between">
              Intelligence Feed
              <span className="text-[9px] bg-gray-50 dark:bg-white/5 px-2.5 py-1 rounded-lg text-gray-500 dark:text-gray-400 cursor-pointer hover:text-indigo-600 dark:hover:text-white transition-all border border-gray-100 dark:border-white/5">FULL AUDIT</span>
            </h3>
            <div className="flex flex-col gap-4">
              {activities.slice(0, 6).map((act, i) => (
                <ActivityItem key={act.id} activity={act} index={i} />
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 p-8 rounded-[32px] shadow-sm dark:shadow-2xl hover:border-indigo-500/20 dark:hover:border-white/10 transition-all">
            <h3 className="text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-8">Capacity Allocation</h3>
            <div className="flex flex-col gap-6">
              {users.slice(0, 4).map(u => (
                <div key={u.id} className="flex flex-col gap-2.5">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white shadow-md">
                        {u.avatar}
                      </div>
                      <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{u.name}</span>
                    </div>
                    <span className={`text-[10px] font-black ${u.workload > 85 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {u.workload}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-gray-100 dark:bg-black/40 rounded-full overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{width:0}} 
                      animate={{width: `${u.workload}%`}} 
                      transition={{duration:1, delay:0.5}}
                      className={`h-full rounded-full ${u.workload > 85 ? 'bg-gradient-to-r from-rose-500 to-rose-600' : 'bg-gradient-to-r from-emerald-500 to-emerald-600'}`} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}

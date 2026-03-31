import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "../store/useStore";
import { 
  FiUser, FiSettings, FiShield, FiChevronRight, FiChevronLeft, 
  FiCheck, FiBell, FiMoon, FiLock, FiGlobe, FiDatabase,
  FiActivity, FiTarget, FiBriefcase, FiMail, FiFileText, FiPieChart, FiUsers, FiCalendar
} from "react-icons/fi";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

function PageWrapper({ title, subtitle, children }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300 + Math.random() * 300);
    
    return () => clearTimeout(timer);
  }, [title]);

  return (
    <div className="w-full h-full flex flex-col pt-4 overflow-x-hidden">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white mb-2">{title}</h1>
          <p className="text-sm text-gray-500 font-medium">{subtitle}</p>
        </div>
      </div>
      
      {isLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center pt-20 pb-40">
           <div className="w-8 h-8 rounded-full border-[3px] border-indigo-500/10 dark:border-white/10 border-t-indigo-600 dark:border-t-indigo-500 animate-spin mb-4"></div>
        </div>
      ) : (
        <motion.div initial="hidden" animate="show" variants={container} className="pb-12 h-full">
          {children}
        </motion.div>
      )}
    </div>
  );
}

function Card({ children, className = "", onClick }) {
  return (
    <motion.div 
      variants={item} 
      onClick={onClick}
      className={`bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 p-6 rounded-[28px] shadow-sm dark:shadow-xl hover:border-indigo-500/30 dark:hover:border-white/10 transition-all flex flex-col gap-2 relative overflow-hidden group ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''} ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      <div className="relative z-10 flex flex-col gap-1 w-full h-full">
        {children}
      </div>
    </motion.div>
  );
}

export function ProfilePage() {
  const user = useStore(state => state.currentUser);
  const tasks = useStore(state => state.tasks);
  const userTasksCount = tasks.filter(t => t.assignedTo === user.id).length;
  const completedTasks = tasks.filter(t => t.assignedTo === user.id && t.status === 'Done').length;

  return (
    <PageWrapper title="My Profile" subtitle="Detailed overview of your personal workspace activities.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="col-span-1 lg:col-span-2 !p-8 flex-col sm:flex-row !gap-8">
          <div className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center text-4xl font-bold text-white shadow-2xl shrink-0">
            {user.avatar}
          </div>
          <div className="flex flex-col justify-center text-center sm:text-left">
            <h2 className="text-3xl font-black text-gray-900 dark:text-white mb-2">{user.name}</h2>
            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mb-4">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20">{user.role}</span>
              <span className="text-xs font-bold text-gray-500 px-3 py-1.5 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/5">{user.email}</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed max-w-lg">
              {user.bio}
            </p>
          </div>
        </Card>
        <Card className="!p-8 h-full flex flex-col justify-between">
          <h3 className="text-gray-400 dark:text-gray-500 font-bold mb-6 uppercase text-[10px] tracking-[0.2em]">Workspace Stats</h3>
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center bg-gray-50 dark:bg-white/5 p-4 rounded-2xl border border-gray-100 dark:border-white/5">
              <span className="text-gray-500 dark:text-gray-400 text-xs font-bold">Assigned Tasks</span>
              <span className="text-2xl font-black text-gray-900 dark:text-white">{userTasksCount}</span>
            </div>
            <div className="flex justify-between items-center bg-indigo-50/50 dark:bg-emerald-400/5 p-4 rounded-2xl border border-indigo-100 dark:border-emerald-400/20">
              <span className="text-indigo-600 dark:text-emerald-400 text-xs font-bold">Completed Tasks</span>
              <span className="text-2xl font-black text-indigo-600 dark:text-emerald-400">{completedTasks}</span>
            </div>
            <div className="flex justify-between items-center bg-indigo-50/50 dark:bg-indigo-500/5 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-500/10">
              <span className="text-indigo-600 dark:text-indigo-400 text-xs font-bold">Workload</span>
              <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{user.workload}%</span>
            </div>
          </div>
        </Card>
      </div>
    </PageWrapper>
  );
}

export function ProjectsPage() {
  const projects = useStore(state => state.projects);

  return (
    <PageWrapper title="Projects" subtitle="Manage all your active and upcoming initiatives strategically.">
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map(p => (
          <Card key={p.id}>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white leading-tight">{p.name}</h3>
              <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${p.status === 'Active' || p.status === 'In Progress' ? 'text-indigo-600 bg-indigo-50 border-indigo-100 dark:text-indigo-400 dark:bg-indigo-500/10 dark:border-indigo-500/20' : 'text-gray-500 bg-gray-50 border-gray-100 dark:bg-white/5 dark:border-white/10'}`}>
                {p.status}
              </span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2 line-clamp-2 font-medium">{p.description}</p>
            <div className="w-full h-1.5 bg-gray-100 dark:bg-white/5 rounded-full my-6 overflow-hidden">
               <motion.div initial={{width:0}} animate={{width:`${p.progress}%`}} className="h-full bg-indigo-600 dark:bg-indigo-500" />
            </div>
            <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center">
               <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{p.endDate || 'No Deadline'}</span>
               <div className="flex -space-x-2">
                 {p.teamMembers?.slice(0,3).map((_, idx) => <div key={idx} className="w-6 h-6 rounded-full bg-indigo-600 border border-white dark:border-[#111116] ring-1 ring-gray-100 dark:ring-white/10"></div>)}
               </div>
            </div>
          </Card>
        ))}
      </div>
    </PageWrapper>
  );
}

export function TasksPage() {
  const tasks = useStore(state => state.tasks);
  const users = useStore(state => state.users);
  const displayTasks = [...tasks].sort((a,b) => a.priority === 'High' ? -1 : 1).slice(0, 15);

  return (
    <PageWrapper title="Tasks" subtitle="Track execution and deliverables across your team.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayTasks.map(t => {
          const assignedUser = users.find(u => u.id === t.assignedTo);
          const color = t.priority === 'High' ? 'rose' : t.priority === 'Medium' ? 'amber' : 'emerald';
                    
          return (
            <Card key={t.id}>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white pr-2 leading-tight mb-3">{t.title}</h3>
              <div className="flex gap-2 mb-6">
                <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-${color}-500/20 text-${color}-600 dark:text-${color}-400 bg-${color}-50 dark:bg-${color}-500/5`}>
                  {t.priority}
                </span>
                <span className="text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded border border-gray-100 dark:border-white/5 text-gray-400 bg-gray-50 dark:bg-white/5">
                  {t.status}
                </span>
              </div>
              <div className="mt-auto pt-4 border-t border-gray-100 dark:border-white/5 flex items-center justify-between">
                 <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-[10px] font-black text-indigo-600 dark:text-indigo-400">{assignedUser?.avatar || '?'}</div>
                    <span className="text-[10px] font-bold text-gray-500">{assignedUser?.name || 'Unassigned'}</span>
                 </div>
              </div>
            </Card>
          )
        })}
      </div>
    </PageWrapper>
  );
}

export function TeamPage() {
  const users = useStore(state => state.users);
  const tasks = useStore(state => state.tasks);
  const colors = ['indigo', 'blue', 'pink', 'emerald', 'orange', 'violet'];

  return (
    <PageWrapper title="Team" subtitle="View member workload and responsibilities.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {users.map((u, i) => {
          const activeTasksCount = tasks.filter(t => t.assignedTo === u.id && t.status !== 'Done').length;
          return (
            <Card key={u.id} className="items-center !p-10 text-center">
              <div className={`w-20 h-20 rounded-[24px] bg-gradient-to-tr from-${colors[i%6]}-500 to-${colors[(i+1)%6]}-500 flex items-center justify-center text-3xl font-black text-white shadow-2xl mb-6`}>{u.avatar}</div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-1">{u.name}</h3>
              <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-[0.15em] uppercase mb-8">{u.role || 'Member'}</p>
              
              <div className="w-full grid grid-cols-2 gap-3 mt-auto">
                 <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] text-gray-400 font-black uppercase mb-1">Queue</p>
                    <p className="text-xl font-black text-gray-900 dark:text-white">{activeTasksCount}</p>
                 </div>
                 <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl border border-gray-100 dark:border-white/5">
                    <p className="text-[10px] text-gray-400 font-black uppercase mb-1">Status</p>
                    <p className="text-xs font-black text-emerald-600 dark:text-emerald-400">ONLINE</p>
                 </div>
              </div>
            </Card>
          )
        })}
      </div>
    </PageWrapper>
  );
}

export function CalendarPage() {
  return (
    <PageWrapper title="Calendar" subtitle="Upcoming critical milestones and project synchronization.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <div className="p-4 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl w-fit mb-6 shadow-sm border border-indigo-100 dark:border-indigo-500/20">
            <FiCalendar className="text-indigo-600 dark:text-indigo-400" size={24} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">Sprint Planning</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 font-medium">Initial project kickoff and roadmap task distribution.</p>
          <span className="text-[10px] font-black tracking-widest uppercase text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-4 py-2 rounded-xl border border-indigo-100 dark:border-indigo-500/20 self-start">20 Mar 2026 • 10:00 AM</span>
        </Card>
      </div>
    </PageWrapper>
  );
}

// SettingsPage removed - handled by standalone Settings.jsx component

export function ReportsPage() {
  return (
    <PageWrapper title="Reports" subtitle="Automatically generated project intelligence summaries.">
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Weekly Performance</h3>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-100 dark:border-emerald-500/20 uppercase tracking-widest">Ready</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-500 mb-6 font-medium">Week 12 Operations Trail</p>
          <button className="text-indigo-600 dark:text-indigo-400 font-black text-xs flex items-center gap-2 hover:gap-3 transition-all self-start uppercase tracking-widest">Export PDF <FiChevronRight /></button>
        </Card>
      </div>
    </PageWrapper>
  );
}

export function DocumentsPage() {
  return (
    <PageWrapper title="Documents" subtitle="Shared assets, technical specifications, and legal audits.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-indigo-100 dark:border-transparent">
            <FiFileText className="text-indigo-600 dark:text-indigo-400" size={28} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">Project Plan.pdf</h3>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-8 block">Added by Alice Freeman</span>
          <button className="mt-auto px-6 py-3 bg-gray-900 dark:bg-white/5 hover:bg-black dark:hover:bg-white/10 rounded-xl text-xs font-black uppercase tracking-widest text-white transition-all shadow-lg shadow-gray-900/10">Synchronize</button>
        </Card>
        <Card>
          <div className="w-14 h-14 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-emerald-100 dark:border-transparent">
            <FiPieChart className="text-emerald-600 dark:text-emerald-400" size={28} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 leading-tight">UI Design.fig</h3>
          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-8 block">Shared via Figma API</span>
          <button className="mt-auto px-6 py-3 bg-gray-50 dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-xl text-xs font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 transition-all border border-gray-200 dark:border-white/5">Open Remote Asset</button>
        </Card>
      </div>
    </PageWrapper>
  );
}

export function AnalyticsPage() {
  const tasks = useStore(state => state.tasks);
  const completedCount = tasks.filter(t => t.status === 'Done').length;
  const totalCount = tasks.length;
  const taskCompletionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 85;

  return (
    <PageWrapper title="Analytics" subtitle="Real-time productivity intelligence and team velocity.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="!p-8 !h-auto">
          <h3 className="text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-widest mb-6">Aggregate Productivity</h3>
          <p className="text-6xl font-black text-gray-900 dark:text-white mb-4">78%</p>
          <div className="w-full h-2.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden mb-6">
            <motion.div initial={{width:0}} animate={{width:`78%`}} transition={{duration:1}} className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"></motion.div>
          </div>
          <p className="text-xs text-emerald-600 font-black flex items-center gap-2">
            <FiActivity size={14} /> ↑ 12% VS LAST QUARTER
          </p>
        </Card>
        <Card className="!p-8 !h-auto">
          <h3 className="text-[10px] text-gray-400 dark:text-gray-500 font-black uppercase tracking-widest mb-6">Task Velocity</h3>
          <p className="text-6xl font-black text-emerald-600 dark:text-emerald-400 mb-4">{taskCompletionRate}%</p>
          <div className="w-full h-2.5 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden relative mb-6">
            <motion.div initial={{width:0}} animate={{width:`${taskCompletionRate}%`}} transition={{duration:1.2}} className="h-full bg-emerald-600 dark:bg-emerald-500 absolute left-0 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)]"></motion.div>
          </div>
          <p className="text-xs text-gray-400 font-black uppercase tracking-widest">Real-time throughput index</p>
        </Card>
      </div>
    </PageWrapper>
  );
}

// MessagesPage moved to standalone Messages.jsx

export function NotificationsPage() {
  const notifications = useStore(state => state.notifications);
  return (
    <PageWrapper title="Notifications" subtitle="Full audit trail of workspace events and alerts.">
       <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
         {notifications.map(n => (
           <Card key={n.id} className={`!p-6 !flex-row items-center gap-5 ${n.read ? 'opacity-50' : 'bg-indigo-50/20 dark:bg-indigo-500/5 border-indigo-200 dark:border-indigo-500/20 shadow-lg'}`}>
              <div className={`p-3 rounded-2xl ${n.read ? 'bg-gray-100 text-gray-400' : 'bg-indigo-600 text-white shadow-indigo-600/20 shadow-md'}`}><FiBell size={20} /></div>
              <div className="flex-1">
                 <h3 className={`text-sm font-black uppercase tracking-tight ${n.read ? 'text-gray-500' : 'text-gray-900 dark:text-white'}`}>{n.text}</h3>
                 <p className="text-[10px] text-gray-400 font-black mt-1 uppercase tracking-[0.1em]">{n.time}</p>
              </div>
              {!n.read && <div className="w-2.5 h-2.5 bg-indigo-600 dark:bg-indigo-500 rounded-full"></div>}
           </Card>
         ))}
       </div>
    </PageWrapper>
  );
}

export function HelpSupportPage() {
  return (
    <PageWrapper title="Help & Support" subtitle="Direct engineering support and documentation suite.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="!p-10">
           <h3 className="text-2xl font-black text-gray-900 dark:text-white mb-2">Technical Docs</h3>
           <p className="text-sm text-gray-500 font-medium mb-10 leading-relaxed">Master the advanced configurations of your enterprise workspace.</p>
           <button className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-widest rounded-2xl transition-all shadow-xl shadow-indigo-600/20 self-start flex items-center gap-3">Browse API <FiChevronRight /></button>
        </Card>
      </div>
    </PageWrapper>
  );
}

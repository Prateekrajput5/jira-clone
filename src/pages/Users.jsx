import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import { FiMail, FiMessageSquare } from "react-icons/fi";

export default function Users() {
  const users = useStore(state => state.users);

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <motion.div initial="hidden" animate="show" variants={container} className="w-full h-full flex flex-col pt-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Team Members</h1>
        <p className="text-sm text-gray-500">Manage workload capacity and roles cross-functionally across all sprints.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {users.map((user) => (
          <motion.div 
             key={user.id} 
             variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }} 
             whileHover={{ y: -6, scale: 1.02 }}
             className="bg-white/5 border border-white/10 p-6 rounded-[24px] flex flex-col gap-6 hover:bg-white/[0.08] transition-all duration-300 shadow-xl hover:shadow-[0_15px_40px_rgba(0,0,0,0.5)] group relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all pointer-events-none"></div>
             
             <div className="flex justify-between items-start relative z-10">
               <div className="flex gap-4 items-center">
                 <div className="w-14 h-14 rounded-full border-2 border-white/10 flex items-center justify-center bg-[#111] text-xl font-bold shadow-md group-hover:border-indigo-500/50 transition-colors">
                   <span className="bg-gradient-to-br from-white to-gray-500 bg-clip-text text-transparent">{user.avatar}</span>
                 </div>
                 <div className="flex flex-col">
                   <h3 className="text-lg font-bold text-white tracking-tight">{user.name}</h3>
                   <span className="text-xs uppercase tracking-widest font-semibold text-indigo-400 mt-0.5">{user.role}</span>
                 </div>
               </div>
             </div>

             <div className="flex flex-col gap-2 relative z-10 mt-auto">
               <div className="flex justify-between text-xs text-gray-400 font-medium">
                 <span>Workload</span>
                 <span className={user.workload > 85 ? 'text-red-400 font-bold' : 'text-emerald-400 font-bold'}>
                   {user.workload}%
                 </span>
               </div>
               <div className="w-full h-[6px] bg-black/50 rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${user.workload}%` }}
                   transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                   className={`h-full rounded-full ${user.workload > 85 ? 'bg-red-500' : user.workload > 50 ? 'bg-indigo-500' : 'bg-emerald-500'}`}
                 />
               </div>
             </div>

             <div className="flex gap-2 relative z-10 mt-1">
               <button className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 flex items-center justify-center gap-2 text-xs font-semibold text-gray-300 transition-colors">
                 <FiMail /> Mail
               </button>
               <button className="flex-1 py-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/20 flex items-center justify-center gap-2 text-xs font-semibold text-indigo-300 transition-colors">
                 <FiMessageSquare /> Ping
               </button>
             </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
import { motion } from "framer-motion";
import { FiClock, FiMoreVertical } from "react-icons/fi";

export default function ProjectCard({ project, users }) {
  const team = project.teamMembers.map(uid => users.find(u => u.id === uid));

  return (
    <motion.div 
      whileHover={{ scale: 1.02, y: -4 }}
      className="bg-white/[0.03] border border-white/[0.08] rounded-2xl p-6 cursor-pointer flex flex-col gap-4 hover:bg-white/[0.06] transition-all hover:border-white/[0.15] hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">{project.name}</h3>
          <p className="text-xs text-gray-400 line-clamp-1">{project.description}</p>
        </div>
        <button className="text-gray-500 hover:text-white transition-colors">
          <FiMoreVertical size={16} />
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider
          ${project.status === 'Active' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30' : 
            project.status === 'Completed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 
            'bg-amber-500/20 text-amber-300 border border-amber-500/30'}`}
        >
          {project.status}
        </span>
        <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white/5 border border-white/10 text-gray-300`}>
          {project.priority}
        </span>
      </div>

      <div className="mt-auto flex flex-col gap-2">
        <div className="flex justify-between text-xs text-gray-400 font-medium">
          <span>Progress</span>
          <span className="text-white">{project.progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full ${project.progress === 100 ? 'bg-emerald-500' : 'bg-indigo-500'}`}
          />
        </div>
      </div>

      <div className="flex justify-between items-center mt-2 border-t border-white/5 pt-4">
        <div className="flex -space-x-2">
          {team.map((u, i) => (
            <div key={i} className="w-7 h-7 rounded-full bg-gray-800 border-2 border-[#16161a] flex items-center justify-center text-[10px] font-bold text-white shadow-sm" title={u?.name}>
              {u?.avatar}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 font-medium">
          <FiClock size={12} />
          <span>{project.endDate}</span>
        </div>
      </div>
    </motion.div>
  );
}

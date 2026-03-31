import { motion } from "framer-motion";

export default function TimelineBar({ project, delayIndex }) {
  // Mock width based on progress
  const barWidth = `${Math.max(10, project.progress)}%`;

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: delayIndex * 0.1 }}
      className="flex items-center gap-4 py-4 border-b border-white/5 hover:bg-white/[0.02] px-4 transition-colors group cursor-pointer"
    >
      <div className="w-48 shrink-0">
        <h4 className="text-sm font-semibold text-gray-200 truncate group-hover:text-white transition-colors">{project.name}</h4>
        <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1">{project.status}</p>
      </div>

      <div className="flex-1 relative h-8 bg-white/[0.03] rounded-lg overflow-hidden border border-white/5 flex items-center">
        {/* The Gantt Bar */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: barWidth }}
          transition={{ duration: 1, delay: 0.2 + (delayIndex * 0.1), ease: "easeOut" }}
          className={`h-6 rounded-md ml-1 relative flex items-center px-3 ${
            project.status === 'Completed' ? 'bg-emerald-500/20 border border-emerald-500/30' :
            project.status === 'On Hold' ? 'bg-amber-500/20 border border-amber-500/30' :
            'bg-indigo-500/20 border border-indigo-500/30'
          }`}
        >
          {/* Progress fill overlay */}
          <div 
            className={`absolute left-0 top-0 bottom-0 opacity-20 ${
              project.status === 'Completed' ? 'bg-emerald-400' :
              project.status === 'On Hold' ? 'bg-amber-400' :
              'bg-indigo-400'
            }`} 
            style={{ width: `${project.progress}%` }}
          />
          <span className={`text-[10px] font-bold z-10 ${
            project.status === 'Completed' ? 'text-emerald-300' :
            project.status === 'On Hold' ? 'text-amber-300' :
            'text-indigo-300'
          }`}>
            {project.progress}%
          </span>
        </motion.div>
      </div>

      <div className="w-32 shrink-0 flex flex-col items-end">
        <span className="text-xs text-gray-400">{project.startDate}</span>
        <span className="text-[10px] text-gray-600">to {project.endDate}</span>
      </div>
    </motion.div>
  );
}

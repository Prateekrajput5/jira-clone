import { motion } from "framer-motion";
import { FiCalendar, FiFlag } from "react-icons/fi";

const priorityColors = {
  High: 'text-red-400 bg-red-400/10 border-red-400/20',
  Medium: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Low: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
};

export default function TaskCard({ task, users }) {
  const user = users.find(u => u.id === task.assignedTo);
  
  return (
    <motion.div 
      layout
      whileHover={{ scale: 1.02, y: -2 }}
      className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-4 cursor-grab active:cursor-grabbing hover:border-white/[0.15] transition-colors shadow-sm flex flex-col gap-3 group"
    >
      <div className="flex justify-between items-start">
        <span className="text-[10px] font-bold text-gray-500 tracking-wider">{task.id.toUpperCase()}</span>
        <div className={`px-2 py-0.5 rounded text-[9px] font-bold border flex items-center gap-1 uppercase ${priorityColors[task.priority]}`}>
          <FiFlag size={9} /> {task.priority}
        </div>
      </div>
      
      <h4 className="text-[13px] font-medium text-gray-200 line-clamp-2 leading-snug group-hover:text-white transition-colors">
        {task.title}
      </h4>
      
      <div className="flex justify-between items-center mt-auto pt-1">
        <div className="flex items-center gap-1.5 text-gray-500 text-[10px] font-medium">
          <FiCalendar size={10} />
          <span>{task.dueDate.substring(5)}</span>
        </div>
        {user && (
          <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-[9px] font-bold text-indigo-300" title={user.name}>
            {user.avatar}
          </div>
        )}
      </div>
    </motion.div>
  );
}

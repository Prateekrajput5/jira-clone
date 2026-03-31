import { motion } from "framer-motion";
import { FiClock } from "react-icons/fi";

export default function ActivityItem({ activity, index }) {
  // Extract initials if avatar isn't provided
  const initials = activity.user.split(' ').map(n => n[0]).join('').toUpperCase();

  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="flex gap-4 p-3 rounded-xl hover:bg-gray-100 dark:hover:bg-white/[0.03] transition-colors border border-transparent hover:border-gray-200 dark:hover:border-white/[0.05] group cursor-default"
    >
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white shadow-sm shrink-0">
        {initials}
      </div>
      <div className="flex flex-col flex-1">
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-snug">
          <span className="font-bold text-gray-900 dark:text-white">{activity.user}</span>{' '}
          <span className="text-gray-500">{activity.action}</span>{' '}
          <span className="font-bold text-indigo-600 dark:text-gray-200">{activity.target}</span>
        </p>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-500 mt-1 font-bold group-hover:text-gray-600 dark:group-hover:text-gray-400 transition-colors">
          <FiClock size={10} />
          {activity.timestamp}
        </div>
      </div>
    </motion.div>
  );
}

import { motion } from "framer-motion";

export default function StatCard({ title, value, icon, trend }) {
  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white dark:bg-[#111116] border border-gray-200 dark:border-white/5 p-6 rounded-3xl flex flex-col gap-4 shadow-sm dark:shadow-xl transition-all hover:bg-gray-50 dark:hover:bg-white/10 hover:border-indigo-500/30 dark:hover:border-white/10 cursor-default"
    >
      <div className="flex justify-between items-center text-gray-500 dark:text-gray-400">
        <span className="text-sm font-medium">{title}</span>
        {icon}
      </div>
      <div className="flex items-end gap-3">
        <span className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">{value}</span>
        {trend && (
          <span className={`text-xs mb-1 font-medium ${trend.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
}

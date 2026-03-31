import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import KanbanColumn from "../components/KanbanColumn";

export default function Board() {
  const tasks = useStore(state => state.tasks);
  
  const columns = ['Todo', 'In Progress', 'Review', 'Done'];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full h-full flex flex-col pt-4"
    >
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Sprint Board</h1>
          <p className="text-sm text-gray-500">Drag and drop tasks. Simulated interactive canvas.</p>
        </div>
        <div className="flex gap-4">
          <input 
            type="text" 
            placeholder="Search tasks..." 
            className="hidden md:block bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-indigo-500 focus:shadow-[0_0_15px_rgba(99,102,241,0.2)] transition-all" 
          />
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-indigo-500 hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] hover:scale-105 active:scale-95 transition-all">
            New Task
          </button>
        </div>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 h-[calc(100vh-200px)] min-h-[500px] custom-scrollbar">
        {columns.map(col => (
          <div key={col} className="w-80 shrink-0 h-full">
            <KanbanColumn title={col} tasks={tasks.filter(t => t.status === col)} />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

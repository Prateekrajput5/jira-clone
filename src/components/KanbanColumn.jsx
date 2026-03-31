import { motion } from "framer-motion";
import TaskCard from "./TaskCard";
import { useStore } from "../store/useStore";

export default function KanbanColumn({ title, tasks }) {
  const users = useStore(state => state.users);

  return (
    <div className="flex flex-col h-full bg-[#111116] rounded-2xl border border-white/5 overflow-hidden">
      <div className="p-4 border-b border-white/5 bg-white/[0.02] flex items-center justify-between shadow-sm">
        <h3 className="font-semibold text-gray-300 text-sm">{title}</h3>
        <span className="w-5 h-5 rounded-md bg-white/5 text-gray-400 text-xs flex items-center justify-center font-bold">
          {tasks.length}
        </span>
      </div>
      
      <div className="flex-1 p-3 overflow-y-auto custom-scrollbar flex flex-col gap-3 min-h-[300px]">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} users={users} />
        ))}
      </div>
    </div>
  );
}

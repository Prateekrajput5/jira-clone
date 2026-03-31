import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import TimelineBar from "../components/TimelineBar";

export default function Timelog() {
  const projects = useStore(state => state.projects);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full h-full flex flex-col pt-4"
    >
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Gantt Timeline</h1>
          <p className="text-sm text-gray-500">Macro overview of all project durations and velocities.</p>
        </div>
      </div>

      <div className="bg-[#111116] border border-white/5 rounded-[24px] overflow-hidden shadow-2xl">
        <div className="flex items-center text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] px-8 py-5 border-b border-white/5 bg-white/[0.01]">
          <div className="w-48">Project Name & Status</div>
          <div className="flex-1 flex justify-between ml-1 text-gray-600 border-x border-white/5 px-4 h-full relative">
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            {/* Visual grid lines for timeline overlay */}
            <div className="absolute inset-0 flex justify-between pointer-events-none opacity-20 px-4">
               <div className="w-[1px] h-full bg-gray-600"></div>
               <div className="w-[1px] h-full bg-gray-600"></div>
               <div className="w-[1px] h-full bg-gray-600"></div>
               <div className="w-[1px] h-full bg-gray-600"></div>
               <div className="w-[1px] h-full bg-gray-600"></div>
               <div className="w-[1px] h-full bg-gray-600"></div>
            </div>
          </div>
          <div className="w-32 text-right">Window</div>
        </div>
        <div className="flex flex-col py-2">
          {projects.map((p, index) => (
             <TimelineBar key={p.id} project={p} delayIndex={index + 1} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
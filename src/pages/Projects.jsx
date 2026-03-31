import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = useStore(state => state.projects);
  const users = useStore(state => state.users);

  const container = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <motion.div initial="hidden" animate="show" variants={container} className="w-full h-full flex flex-col pt-4">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Projects</h1>
          <p className="text-sm text-gray-500">Manage all your active and upcoming initiatives strategically.</p>
        </div>
        <button className="bg-white text-black px-4 py-2 hover:scale-105 active:scale-95 rounded-xl text-sm font-semibold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
          New Project
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((p) => (
          <motion.div key={p.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
             <ProjectCard project={p} users={users} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

import { useDroppable } from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import TaskCard from './TaskCard';
import { Button } from '../common';
import { motion } from 'framer-motion';

const KanbanColumn = ({ column, tasks }) => {
  const { setNodeRef } = useDroppable({ id: column.id });

  const getColumnColor = () => {
    switch (column.id) {
      case 'todo':
        return 'from-blue-50 to-blue-100 dark:from-dark-800 dark:to-dark-700';
      case 'in-progress':
        return 'from-yellow-50 to-yellow-100 dark:from-dark-800 dark:to-dark-700';
      case 'done':
        return 'from-green-50 to-green-100 dark:from-dark-800 dark:to-dark-700';
      default:
        return '';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-gradient-to-b ${getColumnColor()} rounded-lg p-4 min-h-96 border border-dark-200 dark:border-dark-700`}
    >
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-dark-900 dark:text-dark-50 flex items-center gap-2">
            {column.title}
            <span className="bg-dark-200 dark:bg-dark-700 text-dark-600 dark:text-dark-400 text-sm px-2 py-1 rounded-full">
              {tasks.length}
            </span>
          </h2>
        </div>
        <Button
          variant="secondary"
          size="sm"
          className="w-full flex items-center justify-center gap-2"
        >
          <Plus size={16} />
          Add
        </Button>
      </div>

      {/* Tasks Container */}
      <div
        ref={setNodeRef}
        className="space-y-3 min-h-32"
      >
        <SortableContext
          items={tasks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </SortableContext>
      </div>
    </motion.div>
  );
};

export default KanbanColumn;

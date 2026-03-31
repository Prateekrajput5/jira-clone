import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Card } from '../common';
import { PRIORITIES } from '../../constants';
import { formatDate, getDaysUntilDue, isOverdue } from '../../utils/helpers';
import { Calendar, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const TaskCard = ({ task }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  const daysUntilDue = getDaysUntilDue(task.dueDate);
  const overdue = isOverdue(task.dueDate);

  const priorityColor = {
    low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <Card
        hover
        className={`p-4 cursor-grab active:cursor-grabbing border-l-4 ${
          overdue
            ? 'border-l-red-500 border border-red-300 dark:border-red-700'
            : 'border-l-primary-600 border'
        }`}
      >
        {/* Priority Badge */}
        <div className="flex items-start justify-between mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${priorityColor[task.priority]}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          {overdue && <AlertCircle size={16} className="text-red-500" />}
        </div>

        {/* Title */}
        <h3 className="font-semibold text-dark-900 dark:text-dark-50 mb-2 line-clamp-2 text-sm">
          {task.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-dark-600 dark:text-dark-400 mb-3 line-clamp-2">
          {task.description}
        </p>

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {task.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-xs bg-dark-200 dark:bg-dark-700 text-dark-700 dark:text-dark-300 px-2 py-1 rounded"
              >
                {tag}
              </span>
            ))}
            {task.tags.length > 2 && (
              <span className="text-xs text-dark-500">+{task.tags.length - 2}</span>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-dark-200 dark:border-dark-700">
          {/* Assignee */}
          <div className="flex items-center gap-2">
            <span className="text-lg">{task.assignee?.avatar}</span>
            <span className="text-xs text-dark-600 dark:text-dark-400 truncate">
              {task.assignee?.name}
            </span>
          </div>

          {/* Due Date */}
          {task.dueDate && (
            <div
              className={`flex items-center gap-1 text-xs px-2 py-1 rounded ${
                overdue
                  ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200'
                  : daysUntilDue <= 3
                  ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-200'
                  : 'bg-dark-200 dark:bg-dark-700 text-dark-600 dark:text-dark-400'
              }`}
            >
              <Calendar size={12} />
              <span>{daysUntilDue}d</span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
};

export default TaskCard;

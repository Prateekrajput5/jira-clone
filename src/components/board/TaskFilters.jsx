import { Search, Plus, Filter } from 'lucide-react';
import { useBoardStore } from '../../store';
import { Button } from '../common';
import { PRIORITIES } from '../../constants';
import { motion } from 'framer-motion';
import { useState } from 'react';

const TaskFilters = ({ onOpenModal }) => {
  const { search, setSearch, filter, setFilter } = useBoardStore();
  const [showFilters, setShowFilters] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8 space-y-4"
    >
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        {/* Search */}
        <div className="flex-1 flex items-center gap-2 bg-white dark:bg-dark-800 rounded-lg border border-dark-200 dark:border-dark-700 px-4 py-2">
          <Search size={18} className="text-dark-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-transparent outline-none text-dark-900 dark:text-dark-50 placeholder-dark-400"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="md"
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2"
          >
            <Filter size={18} />
            <span className="hidden sm:inline">Filter</span>
          </Button>
          <Button
            variant="primary"
            size="md"
            onClick={onOpenModal}
            className="flex items-center gap-2"
          >
            <Plus size={18} />
            <span className="hidden sm:inline">Add Task</span>
          </Button>
        </div>
      </div>

      {/* Filter Panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white dark:bg-dark-800 rounded-lg border border-dark-200 dark:border-dark-700 p-4 space-y-3"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Priority Filter */}
            <div>
              <label className="block text-sm font-semibold text-dark-700 dark:text-dark-200 mb-2">
                Priority
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="priority"
                    value={null}
                    checked={filter.priority === null}
                    onChange={() => setFilter({ ...filter, priority: null })}
                    className="w-4 h-4"
                  />
                  <span className="text-dark-600 dark:text-dark-300">All</span>
                </label>
                {Object.entries(PRIORITIES).map(([key, value]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      value={key}
                      checked={filter.priority === key}
                      onChange={() => setFilter({ ...filter, priority: key })}
                      className="w-4 h-4"
                    />
                    <span className="text-dark-600 dark:text-dark-300">{value.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-sm font-semibold text-dark-700 dark:text-dark-200 mb-2">
                Status
              </label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value={null}
                    checked={filter.status === null}
                    onChange={() => setFilter({ ...filter, status: null })}
                    className="w-4 h-4"
                  />
                  <span className="text-dark-600 dark:text-dark-300">All</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="todo"
                    checked={filter.status === 'todo'}
                    onChange={() => setFilter({ ...filter, status: 'todo' })}
                    className="w-4 h-4"
                  />
                  <span className="text-dark-600 dark:text-dark-300">To Do</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="in-progress"
                    checked={filter.status === 'in-progress'}
                    onChange={() => setFilter({ ...filter, status: 'in-progress' })}
                    className="w-4 h-4"
                  />
                  <span className="text-dark-600 dark:text-dark-300">In Progress</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="status"
                    value="done"
                    checked={filter.status === 'done'}
                    onChange={() => setFilter({ ...filter, status: 'done' })}
                    className="w-4 h-4"
                  />
                  <span className="text-dark-600 dark:text-dark-300">Done</span>
                </label>
              </div>
            </div>
          </div>

          {/* Reset Button */}
          <div className="pt-3 border-t border-dark-200 dark:border-dark-700">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setFilter({ priority: null, status: null })}
              className="w-full"
            >
              Reset Filters
            </Button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TaskFilters;

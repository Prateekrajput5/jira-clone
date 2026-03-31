export const PRIORITIES = {
  low: { label: 'Low', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300', value: 'low' },
  medium: { label: 'Medium', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300', value: 'medium' },
  high: { label: 'High', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300', value: 'high' },
};

export const STATUSES = {
  todo: { label: 'To Do', color: 'bg-gray-100 dark:bg-gray-700', value: 'todo' },
  'in-progress': { label: 'In Progress', color: 'bg-blue-100 dark:bg-blue-900', value: 'in-progress' },
  done: { label: 'Done', color: 'bg-green-100 dark:bg-green-900', value: 'done' },
};

export const COLUMNS = [
  { id: 'todo', title: 'To Do', statuses: ['todo'] },
  { id: 'in-progress', title: 'In Progress', statuses: ['in-progress'] },
  { id: 'done', title: 'Done', statuses: ['done'] },
];

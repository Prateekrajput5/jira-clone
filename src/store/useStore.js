import { create } from 'zustand';

const initialUsers = [
  { id: 'u1', name: 'Alice Freeman', email: 'alice@arkia.io', avatar: 'A', role: 'Project Manager', workload: 45, bio: 'Experienced Project Manager with a focus on SaaS and product design.' },
  { id: 'u2', name: 'Bob Smith', avatar: 'B', role: 'Developer', workload: 80 },
  { id: 'u3', name: 'Charlie Davis', avatar: 'C', role: 'Designer', workload: 60 },
  { id: 'u4', name: 'Diana Prince', avatar: 'D', role: 'Developer', workload: 30 },
  { id: 'u5', name: 'Ethan Hunt', avatar: 'E', role: 'Developer', workload: 95 },
  { id: 'u6', name: 'Fiona Gallagher', avatar: 'F', role: 'Designer', workload: 20 },
];

const initialProjects = [
  { id: 'p1', name: 'Website Redesign', description: 'Overhauling the corporate website with new branding', status: 'Active', priority: 'High', progress: 70, startDate: '2025-10-01', endDate: '2026-03-25', teamMembers: ['u1', 'u3', 'u4'] },
  { id: 'p2', name: 'Mobile App V2', description: 'React Native app rewrite for performance', status: 'Planning', priority: 'High', progress: 20, startDate: '2025-11-20', endDate: '2026-04-10', teamMembers: ['u1', 'u2', 'u5'] },
  { id: 'p3', name: 'Marketing Campaign', description: 'Q1 User Acquisition strategies', status: 'Completed', priority: 'Medium', progress: 100, startDate: '2025-08-01', endDate: '2025-12-01', teamMembers: ['u1', 'u6'] },
  { id: 'p4', name: 'Internal Dashboard', description: 'Centralized PM hub for internal tools', status: 'Active', priority: 'Medium', progress: 85, startDate: '2025-12-05', endDate: '2026-02-28', teamMembers: ['u2', 'u3'] },
  { id: 'p5', name: 'Legacy API Migration', description: 'Move from v1 to v2 endpoints', status: 'On Hold', priority: 'Low', progress: 15, startDate: '2026-01-10', endDate: '2026-06-30', teamMembers: ['u4', 'u5'] },
];

const initialTasks = Array.from({ length: 20 }).map((_, i) => {
  const priorities = ['High', 'Medium', 'Low'];
  
  // Enforce exactly 2 Done tasks, and 18 non-Done tasks
  let status = 'In Progress';
  if (i < 2) status = 'Done';
  else if (i < 10) status = 'Todo';

  return {
    id: `t${i + 1}`,
    title: `Task component ${i + 1} integration and testing`,
    description: 'Detailed description for task implementation lifecycle.',
    status: status,
    priority: priorities[Math.floor(Math.random() * priorities.length)],
    assignedTo: `u${Math.floor(Math.random() * 6) + 1}`,
    dueDate: '2026-02-15',
    projectId: `p${Math.floor(Math.random() * 5) + 1}`
  };
});

initialTasks[0] = { id: 't1', title: 'Design Landing Page', description: 'Colors and typography setup', status: 'In Progress', priority: 'High', assignedTo: 'u1', dueDate: '2025-12-01', projectId: 'p1' };
initialTasks[1] = { id: 't2', title: 'API Integration', description: 'OAuth2 implementation', status: 'Todo', priority: 'Medium', assignedTo: 'u2', dueDate: '2026-01-20', projectId: 'p2' };
initialTasks[2] = { id: 't3', title: 'Dashboard UI Mockups', description: 'Figma files for review', status: 'Review', priority: 'Medium', assignedTo: 'u6', dueDate: '2026-01-10', projectId: 'p4' };
initialTasks[3] = { id: 't4', title: 'Database Migration Script', description: 'Move users table to new cluster', status: 'Done', priority: 'High', assignedTo: 'u5', dueDate: '2026-01-25', projectId: 'p5' };

const initialActivities = [
  { id: 'a1', user: 'Alice Freeman', action: 'created project', target: 'Website Redesign', timestamp: '2 hours ago' },
  { id: 'a2', user: 'Bob Smith', action: 'moved task', target: 'API Authentication to In Progress', timestamp: '4 hours ago' },
  { id: 'a3', user: 'Charlie Davis', action: 'completed', target: 'Design System Set Up', timestamp: '1 day ago' },
  { id: 'a4', user: 'Fiona Gallagher', action: 'uploaded document', target: 'UI Mockups', timestamp: '1 day ago' },
];

const initialNotifications = [
  { id: 'n1', text: 'Task assigned to you', time: 'just now', read: false },
  { id: 'n2', text: 'New comment on project', time: '5 min ago', read: false },
  { id: 'n3', text: 'Deadline approaching', time: '1 hour ago', read: false }
];

export const useStore = create((set) => ({
  currentUser: initialUsers[0],
  users: initialUsers,
  projects: initialProjects,
  tasks: initialTasks,
  activities: initialActivities,
  notifications: initialNotifications,
  
  updateProfile: (data) => set((state) => ({ 
    currentUser: { ...state.currentUser, ...data },
    users: state.users.map(u => u.id === state.currentUser.id ? { ...u, ...data } : u)
  })),
  
  addTask: (task) => set((state) => ({ tasks: [task, ...state.tasks] })),
  updateTaskStatus: (id, status) => set((state) => ({
    tasks: state.tasks.map(t => t.id === id ? { ...t, status } : t)
  })),
  assignUser: (taskId, userId) => set((state) => ({
    tasks: state.tasks.map(t => t.id === taskId ? { ...t, assignedTo: userId } : t)
  })),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  addUser: (user) => set((state) => ({ users: [...state.users, user] })),

  markNotificationRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
  })),
  markAllNotificationsRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, read: true }))
  })),
  clearNotifications: () => set({ notifications: [] }),

  // Messaging State
  threads: [
    { id: 'th1', participants: ['u1', 'u2'], lastMessage: 'The neural engine integration is live. Syncing now.', timestamp: '2:45 PM', unreadCount: 1, type: 'direct' },
    { id: 'th2', participants: ['u1', 'u3'], lastMessage: 'Can you review the latest UI mockups?', timestamp: 'Yesterday', unreadCount: 0, type: 'direct' },
    { id: 'th3', participants: ['u1', 'u2', 'u3'], name: 'Dev Team Alpha', lastMessage: 'Weekly sync in 10 mins.', timestamp: '10:30 AM', unreadCount: 0, type: 'group' },
  ],
  messages: [
    { id: 'm1', threadId: 'th1', senderId: 'u2', text: 'The neural engine integration is live. Syncing now.', timestamp: '2:45 PM', status: 'read' },
    { id: 'm2', threadId: 'th2', senderId: 'u3', text: 'Can you review the latest UI mockups?', timestamp: 'Yesterday', status: 'read' },
    { id: 'm3', threadId: 'th2', senderId: 'u1', text: 'Sure, I will take a look in an hour.', timestamp: 'Yesterday', status: 'read' },
  ],
  activeThreadId: 'th1',

  setActiveThread: (id) => set({ activeThreadId: id }),
  addMessage: (msg) => set((state) => {
    const newMessages = [...state.messages, { ...msg, id: `m${Date.now()}`, status: 'sent' }];
    const newThreads = state.threads.map(th => 
      th.id === msg.threadId 
        ? { ...th, lastMessage: msg.text, timestamp: msg.timestamp, unreadCount: 0 } 
        : th
    );
    return { messages: newMessages, threads: newThreads };
  }),
  receiveMessage: (msg) => set((state) => {
    const newMessages = [...state.messages, { ...msg, id: `m${Date.now()}`, status: 'delivered' }];
    const newThreads = state.threads.map(th => 
      th.id === msg.threadId 
        ? { ...th, lastMessage: msg.text, timestamp: msg.timestamp, unreadCount: th.id === state.activeThreadId ? 0 : th.unreadCount + 1 } 
        : th
    );
    return { messages: newMessages, threads: newThreads };
  }),

  isDarkMode: true,
  toggleTheme: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
}));

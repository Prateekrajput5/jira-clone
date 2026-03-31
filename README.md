# 🚀 Jira Clone - Ultra-Modern Project Management Frontend

A complete, production-ready project management application built with **React (Vite)**, **Tailwind CSS**, **Framer Motion**, and **Zustand** state management.

[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-purple?logo=tailwindcss)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8.0-yellow?logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

## ✨ Features

### 🎯 Core Features
- ✅ **Modern Authentication** - Beautifully designed login page with validation
- 📊 **Dashboard** - Project overview with stats and recent activity
- 🎯 **Kanban Board** - Drag-and-drop task management with dnd-kit
- 🔍 **Advanced Search** - Search tasks by title and description
- 🎨 **Smart Filters** - Filter by priority and status
- 🌓 **Dark Mode** - Full dark/light theme support
- 📱 **Responsive Design** - Mobile, tablet, and desktop optimized
- ⚡ **Smooth Animations** - Framer Motion throughout the app
- 📲 **Toast Notifications** - Real-time user feedback
- ⏳ **Loading States** - Skeleton loaders for better UX

### 🔥 Advanced Features
- 🎭 **Modal System** - Animated task creation modal
- 🏷️ **Task Tags** - Organize with multiple tags
- 📅 **Due Dates** - Track deadlines with smart indicators
- 👤 **Task Assignment** - Assign tasks with avatars
- 🎯 **Priority Levels** - Low, Medium, High priority badges
- 🔄 **Smart Status** - To Do, In Progress, Done columns
- 🏪 **Global State** - Zustand for state management
- 🪝 **Custom Hooks** - Reusable React hooks
- 🎨 **Professional UI** - Premium design with Tailwind CSS

## 🛠 Tech Stack

### Frontend
- **React 19** - UI library with hooks and suspense
- **Vite 8** - Lightning fast build tool
- **Tailwind CSS 3** - Utility-first CSS framework
- **TypeScript-ready** - Full ES6+ JavaScript

### State & Data
- **Zustand** - Lightweight state management
- **date-fns** - Modern date handling
- **Mock Data** - Built-in sample data

### Interactions
- **@dnd-kit** - Modern drag-and-drop library
- **Framer Motion** - Smooth animations
- **React Hot Toast** - Non-intrusive notifications
- **React Router v7** - Client-side routing

### UI & Icons
- **Lucide React** - Beautiful, consistent icons
- **Custom Components** - Reusable component library

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm installed

### Installation & Setup

```bash
# Navigate to project
cd jira-clone

# Install dependencies (with legacy peer deps)
npm install --legacy-peer-deps

# Start development server
npm run dev
```

Your app opens at: **http://localhost:5174**

### Demo Login
```
Email: demo@example.com
Password: password123
```

## 📂 Project Structure

```
src/
├── components/
│   ├── common/              # Reusable components (Button, Input, Modal, Card, etc.)
│   ├── layout/              # Layout components (Sidebar, Navbar, MainLayout)
│   ├── board/               # Kanban board components (TaskCard, Column, Filters)
│   └── dashboard/           # Dashboard specific components
├── pages/
│   ├── Login.jsx           # Authentication page
│   ├── Dashboard.jsx       # Project overview
│   ├── Board.jsx           # Main Kanban board
│   └── Settings.jsx        # User settings
├── store/
│   └── index.js            # Zustand store (Auth, Board, UI)
├── hooks/                  # Custom React hooks
├── utils/
│   └── helpers.js          # Utility functions (date, formatting, etc.)
├── constants/
│   └── index.js            # App constants (priorities, statuses, columns)
├── mock/
│   └── data.js             # Mock tasks and projects data
├── App.jsx                 # Main app component with routing
├── main.jsx                # App entry point
└── index.css               # Global styles with Tailwind directives

Config:
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
└── package.json            # Dependencies and scripts
```

## 🎯 Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Login | User authentication page |
| `/dashboard` | Dashboard | Project overview and analytics |
| `/board` | Board | Main Kanban board interface |
| `/settings` | Settings | User preferences and configuration |

## 🎨 Component Library

### Common Components
- **Button** - Variants: primary, secondary, ghost, danger
- **Input** - With label, error handling, and validation
- **Modal** - Animated modal with customizable sizes
- **Card** - Reusable card wrapper with hover effects
- **Badge** - Priority and status badges
- **Skeleton** - Loading state components
- **Toast** - Success, error, and info notifications

### Layout Components
- **Sidebar** - Collapsible navigation sidebar
- **Navbar** - Top navigation with search and controls
- **MainLayout** - Combines sidebar and navbar

### Board Components
- **KanbanColumn** - Drop zone for tasks
- **TaskCard** - Individual task with drag support
- **TaskModal** - Task creation form
- **TaskFilters** - Search and filter interface

## 🌓 Dark Mode

### Features
- ✅ Light and dark themes
- ✅ System preference detection
- ✅ Manual toggle in navbar and settings
- ✅ LocalStorage persistence
- ✅ Smooth transitions

### How to Use
1. Click the moon/sun icon in the navbar
2. Or toggle in Settings page
3. Preference is saved automatically

## 🎯 State Management (Zustand)

### Auth Store
```javascript
const { user, isAuthenticated, login, logout } = useAuthStore();
```

### Board Store
```javascript
const {
  tasks,
  addTask,
  updateTask,
  deleteTask,
  moveTask,
  filter,
  setFilter,
  search,
  setSearch,
} = useBoardStore();
```

### UI Store
```javascript
const {
  isDarkMode,
  toggleDarkMode,
  sidebarOpen,
  toggleSidebar,
} = useUIStore();
```

## 📊 Features in Detail

### Kanban Board
- **Drag & Drop** - Move tasks between columns smoothly
- **Real-time Updates** - State updates instantly
- **Visual Feedback** - Hover effects and animations
- **Smart Columns**:
  - 🔵 **To Do** - New and unstarted tasks
  - 🟡 **In Progress** - Currently being worked on
  - 🟢 **Done** - Completed tasks

### Task Management
#### Create Tasks
```
1. Click "Add Task" button
2. Fill in details (title, description, priority, etc.)
3. Add tags if needed
4. Set due date
5. Click "Create Task"
```

#### Filter & Search
```
- Search by title or description
- Filter by priority (Low/Medium/High)
- Filter by status (To Do/In Progress/Done)
- Reset filters to show all
```

## 📦 Available Scripts

```bash
# Development
npm run dev              # Start dev server with hot reload

# Production
npm run build            # Create optimized production build
npm run preview          # Preview production build locally

# Code Quality
npm run lint             # Run ESLint
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates a `dist/` folder with optimized, production-ready files.

### Deploy To
- **Vercel** - Zero-config deployment
- **Netlify** - Easy GitHub integration
- **GitHub Pages** - Static hosting
- **Firebase Hosting** - Google's platform
- **AWS S3 + CloudFront** - Scalable solution

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Quick reference guide
- **[PROJECT_GUIDE.md](PROJECT_GUIDE.md)** - Detailed documentation

## 🐛 Troubleshooting

### Port in Use
```bash
# The dev server will automatically try the next port
# Or specify a port:
npm run dev -- --port 3000
```

### Module Not Found
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install --legacy-peer-deps
```

## 🔮 Future Enhancements

### Phase 2
- Real backend API integration
- User authentication system
- Database persistence
- Team collaboration

### Phase 3
- Real-time updates (WebSocket)
- Comments and activity log
- File attachments
- Email notifications

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Credits

- Design inspired by modern SaaS products
- Built with cutting-edge React patterns
- Styled with Tailwind CSS
- Animated with Framer Motion

## 🎉 Let's Build Together!

This is a foundation for your project management tool. Customize it, extend it, and make it your own!

**Happy coding!** 🚀

---

**Made with ❤️ using React, Tailwind CSS, and modern web technologies**
#   j i r a - c l o n e  
 #   j i r a - c l o n e  
 
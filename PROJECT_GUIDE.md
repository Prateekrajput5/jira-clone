# Jira Clone - Ultra-Modern Project Management Frontend

A complete, production-ready Jira-like project management application built with React (Vite), Tailwind CSS, Framer Motion, and Zustand state management.

## 🚀 Features

### Core Features
- ✅ **Authentication** - Modern login page with validation
- 📊 **Dashboard** - Project overview, stats, and recent activity
- 🎯 **Kanban Board** - Drag-and-drop task management
- 🔍 **Search & Filters** - Advanced task filtering by priority and status
- 🌓 **Dark Mode** - Full dark mode support with toggle
- 📱 **Responsive Design** - Mobile-first, fully responsive layout
- ⚡ **Smooth Animations** - Framer Motion animations throughout
- 🎨 **Professional UI** - Modern design with Tailwind CSS
- 📲 **Toast Notifications** - Real-time feedback with react-hot-toast
- ⏳ **Loading Skeletons** - Beautiful loading states

### Advanced Features
- 🪝 **Custom Hooks** - Reusable React hooks
- 🏪 **State Management** - Zustand for global state
- 🎭 **Modal System** - Animated modal for task creation
- 🏷️ **Task Tags** - Add and manage task tags
- 📅 **Due Dates** - Track task deadlines with visual indicators
- 👤 **Assignees** - Task assignment with avatars
- 🎯 **Priority Levels** - Low, Medium, High priority badges
- 🔄 **Task Status** - To Do, In Progress, Done columns

## 📁 Project Structure

```
jira-clone/
├── src/
│   ├── components/
│   │   ├── common/              # Reusable components
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Card.jsx
│   │   │   ├── Badge.jsx
│   │   │   ├── Toast.jsx
│   │   │   ├── Skeleton.jsx
│   │   │   └── index.js
│   │   ├── layout/              # Layout components
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Navbar.jsx
│   │   │   ├── MainLayout.jsx
│   │   │   └── index.js
│   │   ├── board/               # Kanban board components
│   │   │   ├── KanbanColumn.jsx
│   │   │   ├── TaskCard.jsx
│   │   │   ├── TaskModal.jsx
│   │   │   ├── TaskFilters.jsx
│   │   │   └── index.js
│   │   └── dashboard/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Board.jsx
│   │   └── Settings.jsx
│   ├── store/
│   │   └── index.js             # Zustand store
│   ├── hooks/                   # Custom hooks
│   ├── utils/
│   │   └── helpers.js           # Utility functions
│   ├── constants/
│   │   └── index.js             # App constants
│   ├── mock/
│   │   └── data.js              # Mock data
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Tailwind styles
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🛠 Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Routing**: React Router v7
- **Date Handling**: date-fns

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm

### Steps

1. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   Server will run on `http://localhost:5174` (or next available port)

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🔐 Demo Credentials

Use these credentials on the login page:
- **Email**: demo@example.com
- **Password**: password123

## 🎯 Routing

| Route | Page | Description |
|-------|------|-------------|
| `/` | Login | Authentication page |
| `/dashboard` | Dashboard | Project overview and stats |
| `/board` | Kanban Board | Drag-and-drop task management |
| `/settings` | Settings | User preferences and configuration |

## 🎨 UI Components

### Common Components

**Button**
```jsx
<Button variant="primary" size="md" onClick={() => {}}>
  Click Me
</Button>
```
Variants: `primary`, `secondary`, `ghost`, `danger`
Sizes: `sm`, `md`, `lg`

**Input**
```jsx
<Input 
  label="Email" 
  type="email" 
  placeholder="Enter email"
  error={error}
/>
```

**Modal**
```jsx
<Modal 
  isOpen={isOpen}
  onClose={onClose}
  title="Add Task"
  size="lg"
>
  {/* Content */}
</Modal>
```

**Card**
```jsx
<Card className="p-6">
  {/* Content */}
</Card>
```

**Badge**
```jsx
<Badge variant="primary">High Priority</Badge>
```
Variants: `default`, `primary`, `success`, `warning`, `danger`

## 🌓 Dark Mode

Dark mode is automatic based on system preference but can be toggled via:
- Settings page toggle button
- Navbar moon/sun icon

The preference is saved in localStorage.

## 📋 State Management (Zustand)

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

## 🎯 Task Features

### Create Task
1. Click "Add Task" button in board filters
2. Fill in task details:
   - Title (required)
   - Description
   - Priority (Low/Medium/High)
   - Status (To Do/In Progress/Done)
   - Due Date
   - Tags (up to 5)
3. Click "Create Task"

### Drag & Drop
- Drag task cards between columns
- Seamless state updates
- Visual feedback during dragging

### Filter & Search
- Search by task title or description
- Filter by priority level
- Filter by status
- Reset filters to show all

## 🎨 Color Palette

### Light Mode
- Background: White
- Text: Dark Gray
- Primary: Purple (#a855f7)
- Secondary: Light Gray

### Dark Mode
- Background: Dark (#111827)
- Text: Light Gray
- Primary: Light Purple (#c084fc)
- Secondary: Dark Gray

## 📱 Responsive Breakpoints

- Mobile: < 640px (full-width layout)
- Tablet: 640px - 1024px (optimized spacing)
- Desktop: > 1024px (full sidebar + content)

## 🚀 Performance Optimizations

- Code splitting with Vite
- Image optimization
- CSS tree-shaking with Tailwind
- React compiler optimization
- Lazy loading with Suspense (optional)

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 📚 Component Patterns

### Using Toast Notifications
```javascript
import { showToast } from '../components/common/Toast';

showToast.success('Task created!');
showToast.error('Failed to create task');
showToast.info('Info message');
```

### Using Skeleton Loading
```javascript
import { Skeleton, SkeletonCard, SkeletonBoard } from '../components/common';

{loading ? <SkeletonBoard /> : <Board />}
```

### Dark Mode Detection
```javascript
const { isDarkMode, toggleDarkMode } = useUIStore();

if (isDarkMode) {
  // Dark mode specific code
}
```

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand](https://github.com/pmndrs/zustand)
- [dnd-kit](https://docs.dndkit.com)
- [Framer Motion](https://www.framer.com/motion)

## 🐛 Known Limitations

- Mock data (no real backend integration yet)
- Tasks not persisted (reset on page reload)
- Single user mode
- No real-time collaboration

## 🚀 Future Enhancements

- Real backend API integration
- User authentication with JWT
- Real-time updates with WebSocket
- Team collaboration features
- Task comments and activity log
- File attachments
- Sprint planning
- Reporting and analytics

## 📄 License

MIT

## 🤝 Contributing

Feel free to fork and submit pull requests for any improvements!

## 📞 Support

For issues or questions, create an issue on GitHub.

---

**Happy Project Managing! 🎉**

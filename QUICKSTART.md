# 🚀 Quick Start Guide

Welcome to your ultra-modern Jira Clone! This guide will get you up and running in minutes.

## Prerequisites
- Node.js 16 or higher
- npm or yarn

## Getting Started

### 1. Setup (Already Done ✅)
Dependencies are installed and configured. The project is ready to run!

### 2. Start the Development Server
```bash
npm run dev
```

Your app will open at: **http://localhost:5174**

### 3. Login to the App
Use demo credentials:
- **Email**: demo@example.com  
- **Password**: password123

## 🎯 What You Can Do

### Dashboard Page
- View project statistics
- See active projects
- Check recent activity
- Get an overview of your workload

### Board Page
The main Kanban board with three columns:

#### ✍️ Create Tasks
1. Click **"Add Task"** button
2. Fill in the task details
3. Click **"Create Task"**

#### 🔍 Find Tasks
- Type in the **search box** to find tasks by title or description
- Use **Filter** button to filter by:
  - Priority (Low, Medium, High)
  - Status (To Do, In Progress, Done)

#### 🎯 Manage Tasks
- **Drag and drop** tasks between columns
- Tasks update instantly
- Visual indicators show:
  - Priority level (color badges)
  - Due date with countdown
  - Assignee avatar
  - Tags

### Settings Page
- View your profile
- Configure notifications
- Update security settings
- Adjust theme and appearance
- **Toggle dark mode** 🌓

## 🎨 Features You'll Notice

### Beautiful Design
- Modern, clean interface
- Smooth animations when moving between pages
- Gradient backgrounds and shadows
- Professional color palette

### Dark Mode
- Click the **moon/sun icon** in the navbar
- Automatically matches your system preference
- Settings are saved

### Responsive Layout
- Works perfectly on mobile, tablet, and desktop
- Sidebar collapses on mobile
- Touch-friendly buttons and inputs

### Smooth Interactions
- Drag and drop is smooth and responsive
- Modals have entrance animations
- Cards have hover effects
- Everything feels premium

## 📱 Mobile Tips

On mobile devices:
- Click the **menu icon** (☰) to open sidebar
- Click anywhere outside to close sidebar
- All features work the same

## 🎓 Code Structure

If you want to customize things:

- **Components**: `src/components/` - Reusable UI components
- **Pages**: `src/pages/` - Full page views
- **State**: `src/store/` - Global state with Zustand
- **Styles**: `src/index.css` - Global styles with Tailwind
- **Data**: `src/mock/data.js` - Sample tasks and projects

## 🔧 Common Tasks

### Add a New Task
```
1. Go to /board
2. Click "Add Task"
3. Fill the form and submit
```

### Filter Tasks
```
1. Click "Filter" button
2. Select priority or status
3. Click "Reset Filters" to clear
```

### Switch Dark Mode
```
1. Click moon icon in navbar OR
2. Go to Settings and toggle Dark Mode
```

### Navigate Between Pages
Use the sidebar:
- 📊 **Dashboard** - Overview page
- 🎯 **Board** - Task management
- ⚙️ **Settings** - User preferences

## 🐛 Troubleshooting

### App not loading?
```bash
# Restart the dev server
npm run dev
```

### Dark mode not persisting?
- Check if you modified `localStorage`
- Try clearing browser cache

### Components not styling?
- Ensure Tailwind CSS is compiled
- Check `tailwind.config.js` is present

## 📦 Building for Production

When ready to deploy:

```bash
# Create optimized build
npm run build

# Preview the build locally
npm run preview
```

The `dist/` folder contains your production-ready app!

## 🎉 Next Steps

### Explore the Code
1. Open `src/components/common` to see reusable components
2. Check `src/store/index.js` to understand state management
3. Look at `src/pages/Board.jsx` to see drag-and-drop implementation

### Customize
- Change colors in `tailwind.config.js`
- Modify mock data in `src/mock/data.js`
- Add your own components in `src/components/`

### Connect to Backend
- Update API calls in store (currently using mock data)
- Implement real authentication
- Connect to real database

## 📚 Get Help

### Resources
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Zustand Guide](https://github.com/pmndrs/zustand)

### Debug Tips
- Open **DevTools** (F12) to inspect
- Check **Console** for errors
- Use **React DevTools** extension

## 🎊 You're All Set!

Your modern Jira clone is ready to use. Start managing projects like a pro! 🚀

**Questions?** Check the full `PROJECT_GUIDE.md` for detailed documentation.

Happy coding! 💻✨

import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useStore } from "./store/useStore";
import { AnimatePresence } from "framer-motion";

import DashboardLayout from "./pages/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import Login from "./pages/login";

// Import dynamically generated static sections
import {
  ProjectsPage, TasksPage, TeamPage, ReportsPage,
  NotificationsPage,
  HelpSupportPage, ProfilePage
} from "./pages/SectionPages";
import SettingsPage from "./pages/Settings";
import MessagesPage from "./pages/Messages";
import AnalyticsPage from "./pages/Analytics";
import { DocumentsPage } from "./pages/DocumentsPage";
import { CalendarPage } from "./pages/CalendarPage";

function AnimatedRoutes({ isAuth, setIsAuth }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Login setIsAuth={setIsAuth} />} />

        <Route
          path="/dashboard"
          element={
            isAuth ? (
              <DashboardLayout setIsAuth={setIsAuth} />
            ) : (
              <Navigate to="/" />
            )
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="documents" element={<DocumentsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="notifications" element={<NotificationsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="help" element={<HelpSupportPage />} />
          <Route path="history" element={<DashboardHome />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [isAuth, setIsAuth] = useState(false);
  const isDarkMode = useStore((state) => state.isDarkMode);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      <AnimatedRoutes isAuth={isAuth} setIsAuth={setIsAuth} />
    </BrowserRouter>
  );
}
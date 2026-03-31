import React, { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiBell, FiPlus, FiGrid, FiFolder, FiCheckSquare, FiUsers, 
  FiCalendar, FiPieChart, FiFileText, FiBarChart2, 
  FiMessageSquare, FiSettings, FiHelpCircle, FiLogOut, FiX,
  FiUser, FiEdit2, FiSun, FiMoon
} from "react-icons/fi";
import { useStore } from "../store/useStore";

export default function DashboardLayout({ setIsAuth }) {
  const navigate = useNavigate();
  // Global Store Bindings
  const { currentUser, updateProfile, notifications, markNotificationRead, markAllNotificationsRead, clearNotifications, addProject, addTask, addUser, isDarkMode, toggleTheme } = useStore();
  const unreadCount = notifications.filter(n => !n.read).length;

  // Header Dropdown States
  const [showNotifications, setShowNotifications] = useState(false);
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Modal States
  const [showReportModal, setShowReportModal] = useState(false);
  const [showAddProjectModal, setShowAddProjectModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);

  // Simulation States
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSimulatingAction, setIsSimulatingAction] = useState(false);
  const [reportData, setReportData] = useState(null);

  const closeAllMenus = () => {
    setShowNotifications(false);
    setShowAddMenu(false);
    setShowProfileMenu(false);
  };

  const handleGenerateReport = () => {
    setShowReportModal(true);
    setIsGenerating(true);
    setReportData(null);
    closeAllMenus();
    
    // Simulate real SaaS latency
    setTimeout(() => {
      setIsGenerating(false);
      setReportData({
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        user: "Alice",
        metrics: { projects: 5, active: 18, completed: 2, productivity: "78%" },
        status: { web: "70%", mobile: "20%" },
        analysis: { completed: 2, pending: 16, overdue: 2 },
        team: { alice: 5, bob: 3, charlie: 4 },
        insights: ["Productivity improving", "Task backlog increasing", "Need better task distribution"],
        risks: ["Overdue tasks", "Project delays"]
      });
    }, 1200); 
  };

  const handleSimulatedSubmit = (e, callback, closeModal) => {
    e.preventDefault();
    setIsSimulatingAction(true);
    setTimeout(() => {
      setIsSimulatingAction(false);
      if (callback) callback();
      closeModal(false);
    }, 800);
  };

  const handleAddProject = (e) => {
    handleSimulatedSubmit(e, () => {
      const formData = new FormData(e.target);
      addProject({
        id: `p${Math.random()}`,
        name: formData.get('name'),
        description: 'Newly created project scope.',
        status: 'Planning',
        priority: 'Medium',
        progress: 0,
        startDate: new Date().toISOString().split('T')[0],
        endDate: formData.get('deadline'),
        teamMembers: ['u1']
      });
    }, setShowAddProjectModal);
  };

  const handleAddTask = (e) => {
    handleSimulatedSubmit(e, () => {
      const formData = new FormData(e.target);
      addTask({
        id: `t${Math.random()}`,
        title: formData.get('title'),
        description: 'Newly assigned task.',
        status: 'Todo',
        priority: formData.get('priority'),
        assignedTo: formData.get('user'),
        dueDate: new Date().toISOString().split('T')[0],
        projectId: 'p1'
      });
    }, setShowAddTaskModal);
  };

  const handleInviteMembers = (e) => {
    handleSimulatedSubmit(e, () => {
      const formData = new FormData(e.target);
      addUser({
        id: `u${Math.random()}`,
        name: formData.get('name'),
        avatar: formData.get('name').charAt(0).toUpperCase(),
        role: formData.get('role'),
        workload: 0
      });
    }, setShowInviteModal);
  };

  const handleEditProfile = (e) => {
    handleSimulatedSubmit(e, () => {
      const formData = new FormData(e.target);
      updateProfile({
        name: formData.get('name'),
        email: formData.get('email'),
        bio: formData.get('bio')
      });
    }, setShowEditProfileModal);
  };

  const renderModal = (title, onClose, onSubmit, children) => (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#0D0D12]/80 backdrop-blur-sm">
      <motion.div initial={{opacity:0, scale:0.95}} animate={{opacity:1, scale:1}} className="bg-[#111116] border border-white/10 p-6 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] w-full max-w-md relative overflow-hidden">
         <h2 className="text-xl font-bold text-white mb-6">{title}</h2>
         {isSimulatingAction ? (
            <div className="py-16 flex flex-col items-center justify-center gap-4">
               <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
               <p className="text-sm text-gray-400 animate-pulse">Processing request...</p>
            </div>
         ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-4">
              {children}
              <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-white/5">
                <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-colors font-medium text-sm">Cancel</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-500/20 font-medium text-sm">Save Changes</button>
              </div>
            </form>
         )}
      </motion.div>
    </div>
  );

  const topNavLinks = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Reports", path: "/dashboard/reports" },
    { name: "Documents", path: "/dashboard/documents" },
    { name: "Analytics", path: "/dashboard/analytics" },
    { name: "History", path: "/dashboard/history" },
    { name: "Settings", path: "/dashboard/settings" },
  ];

  const sidebarLinksMenu = [
    { name: "Dashboard", icon: FiGrid, path: "/dashboard" },
    { name: "Projects", icon: FiFolder, path: "/dashboard/projects" },
    { name: "Tasks", icon: FiCheckSquare, path: "/dashboard/tasks" },
    { name: "Team", icon: FiUsers, path: "/dashboard/team" },
    { name: "Calendar", icon: FiCalendar, path: "/dashboard/calendar" },
    { name: "Reports", icon: FiPieChart, path: "/dashboard/reports" },
    { name: "Documents", icon: FiFileText, path: "/dashboard/documents" },
    { name: "Analytics", icon: FiBarChart2, path: "/dashboard/analytics" },
    { name: "Messages", icon: FiMessageSquare, path: "/dashboard/messages" },
    { name: "Notifications", icon: FiBell, path: "/dashboard/notifications" },
    { name: "Settings", icon: FiSettings, path: "/dashboard/settings" },
    { name: "Help & Support", icon: FiHelpCircle, path: "/dashboard/help" },
  ];

  return (
    <motion.div 
      className="min-h-screen bg-gray-50 dark:bg-[#0D0D12] text-gray-900 dark:text-white font-sans flex transition-colors duration-500"
      initial={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
    >
      {/* LEFT SIDEBAR */}
      <aside className="hidden lg:flex w-64 bg-white dark:bg-[#111116] border-r border-gray-200 dark:border-white/5 flex-col py-6 px-4 shrink-0 shadow-xl z-10 transition-colors duration-500">
        <div className="flex items-center gap-3 px-2 mb-10">
          <div className="w-9 h-9 bg-indigo-600 text-white flex items-center justify-center rounded-xl font-bold shadow-lg">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
               <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">PMS</span>
        </div>

        <nav className="flex flex-col gap-1 flex-1 overflow-y-auto custom-scrollbar">
          {sidebarLinksMenu.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink 
                key={link.name} 
                to={link.path}
                end={link.name === "Dashboard"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-sm font-medium w-full text-left ${
                    isActive ? "bg-indigo-600 text-white shadow-lg" : "text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5"
                  }`
                }
              >
                <Icon size={18} />
                {link.name}
              </NavLink>
            )
          })}
        </nav>
      </aside>

      {/* Main Right Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <motion.header 
          className="flex items-center justify-between px-6 lg:px-10 py-6 z-40 relative"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
        >
          {/* Center/Left: Nav Pills */}
          <nav className="hidden md:flex bg-gray-100 dark:bg-[#16161D] rounded-full p-1 border border-gray-200 dark:border-white/5 shadow-inner transition-colors duration-500">
            {topNavLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.name === "Dashboard"}
                className={({ isActive }) =>
                  `px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive ? "bg-white dark:bg-white text-black shadow-md" : "text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/5"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right: Actions */}
          <div className="flex items-center gap-3 sm:gap-4 ml-auto relative">
            
            {/* INVISIBLE OVERLAY */}
            {(showNotifications || showAddMenu || showProfileMenu) && (
              <div className="fixed inset-0 z-20" onClick={closeAllMenus}></div>
            )}

            {/* GENERATE REPORT BUTTON */}
            <button onClick={handleGenerateReport} className="hidden sm:block bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-[0_0_15px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_rgba(79,70,229,0.5)] z-30 relative border border-indigo-400/20">
              Generate Report
            </button>
            
            {/* THEME TOGGLE */}
            <motion.button 
              whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTheme}
                className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/5 flex items-center justify-center bg-white dark:bg-[#16161D] hover:bg-gray-50 dark:hover:bg-white/10 transition-colors shadow-sm relative z-30"
                title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDarkMode ? <FiSun className="text-yellow-400" size={18} /> : <FiMoon className="text-indigo-600" size={18} />}
              </motion.button>

              {/* NOTIFICATIONS */}
              <div className="relative z-30">
                <motion.button 
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => { setShowNotifications(!showNotifications); setShowAddMenu(false); setShowProfileMenu(false); }}
                  className={`w-10 h-10 rounded-full border border-gray-200 dark:border-white/5 flex items-center justify-center transition-colors shadow-sm relative ${showNotifications ? 'bg-indigo-50 dark:bg-white/10' : 'bg-white dark:bg-[#16161D] hover:bg-gray-50 dark:hover:bg-white/10'}`}
                >
                  <FiBell className={showNotifications ? "text-indigo-600 dark:text-white" : "text-gray-500 dark:text-gray-300"} size={18} />
                  {unreadCount > 0 && <span className="absolute top-2 right-3 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-[#16161D]"></span>}
                </motion.button>
              <AnimatePresence>
                {showNotifications && (
                  <motion.div initial={{opacity:0, y:10, scale:0.95}} animate={{opacity:1, y:0, scale:1}} exit={{opacity:0, y:10, scale:0.95}} className="absolute right-0 mt-3 w-80 bg-white dark:bg-[#16161D] border border-gray-200 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden flex flex-col origin-top-right">
                    <div className="px-4 py-3 border-b border-gray-100 dark:border-white/5 flex justify-between items-center bg-gray-50 dark:bg-white/5">
                       <h3 className="font-bold text-gray-900 dark:text-white text-sm">Notifications</h3>
                       {notifications.length > 0 && <button onClick={clearNotifications} className="text-[10px] text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors">Clear All</button>}
                    </div>
                    <div className="max-h-80 overflow-y-auto custom-scrollbar flex flex-col">
                       {notifications.length === 0 ? (
                         <div className="p-8 text-center text-sm text-gray-500">No new notifications</div>
                       ) : (
                         notifications.map(n => (
                           <div key={n.id} onClick={() => markNotificationRead(n.id)} className={`px-4 py-3 border-b border-gray-100 dark:border-white/5 cursor-pointer transition-colors ${n.read ? 'opacity-50 hover:bg-gray-50 dark:hover:bg-white/5' : 'bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20'}`}>
                             <p className={`text-sm ${n.read ? 'text-gray-500 dark:text-gray-400' : 'text-gray-900 dark:text-gray-200 font-medium'}`}>{n.text}</p>
                             <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-1">{n.time}</p>
                           </div>
                         ))
                       )}
                    </div>
                    {unreadCount > 0 && (
                      <button onClick={markAllNotificationsRead} className="w-full text-center py-2.5 text-xs font-medium text-indigo-400 hover:bg-indigo-500/10 border-t border-white/5 transition-colors">Mark all as read</button>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* QUICK ADD MENU */}
            <div className="relative z-30">
              <motion.button 
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => { setShowAddMenu(!showAddMenu); setShowNotifications(false); setShowProfileMenu(false); }}
                className="w-10 h-10 rounded-full bg-indigo-600 border border-indigo-500 flex items-center justify-center shadow-lg hover:bg-indigo-500 hover:shadow-indigo-500/30 transition-all"
              >
                <FiPlus className="text-white" size={20} />
              </motion.button>
              <AnimatePresence>
                {showAddMenu && (
                  <motion.div initial={{opacity:0, y:10, scale:0.95}} animate={{opacity:1, y:0, scale:1}} exit={{opacity:0, y:10, scale:0.95}} className="absolute right-0 mt-3 w-56 bg-white dark:bg-[#16161D] border border-gray-200 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden py-2 origin-top-right">
                    <button onClick={() => {setShowAddMenu(false); setShowAddProjectModal(true);}} className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-700 dark:text-gray-200 transition-colors flex items-center gap-2"><FiFolder size={14}/> Create New Project</button>
                    <button onClick={() => {setShowAddMenu(false); setShowAddTaskModal(true);}} className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-700 dark:text-gray-200 transition-colors flex items-center gap-2"><FiCheckSquare size={14}/> Create New Task</button>
                    <button onClick={() => {setShowAddMenu(false); setShowInviteModal(true);}} className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-700 dark:text-gray-200 transition-colors flex items-center gap-2"><FiUsers size={14}/> Invite Team Member</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* PROFILE MENU */}
            <div className="relative z-30">
              <motion.div 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setShowProfileMenu(!showProfileMenu); setShowNotifications(false); setShowAddMenu(false); }}
                className={`flex items-center gap-3 bg-white dark:bg-[#16161D] px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-gray-200 dark:border-white/5 cursor-pointer transition-colors shadow-sm group ${showProfileMenu ? 'bg-gray-100 dark:bg-white/10' : 'hover:bg-gray-50 dark:hover:bg-white/10'}`}
              >
                <div className="w-8 h-8 bg-gradient-to-tr from-pink-500 to-indigo-500 rounded-full flex items-center justify-center font-bold text-white shadow-inner">
                  {currentUser.avatar}
                </div>
                <div className="hidden sm:flex flex-col">
                  <span className="text-[12px] font-semibold text-gray-900 dark:text-gray-200 leading-tight">{currentUser.name}</span>
                  <span className="text-[10px] text-gray-500 dark:text-gray-400 leading-tight">{currentUser.role}</span>
                </div>
              </motion.div>
              <AnimatePresence>
                {showProfileMenu && (
                  <motion.div initial={{opacity:0, y:10, scale:0.95}} animate={{opacity:1, y:0, scale:1}} exit={{opacity:0, y:10, scale:0.95}} className="absolute right-0 mt-3 w-48 bg-white dark:bg-[#16161D] border border-gray-200 dark:border-white/10 rounded-2xl shadow-xl overflow-hidden py-2 origin-top-right">
                    <button onClick={() => { closeAllMenus(); navigate("/dashboard/profile"); }} className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-700 dark:text-gray-200 transition-colors flex items-center gap-3"><FiUser className="text-indigo-600 dark:text-indigo-400" size={16}/> View Profile</button>
                    <button onClick={() => { closeAllMenus(); setShowEditProfileModal(true); }} className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-700 dark:text-gray-200 transition-colors flex items-center gap-3"><FiEdit2 className="text-indigo-600 dark:text-indigo-400" size={16}/> Edit Profile</button>
                    <button onClick={() => { closeAllMenus(); navigate("/dashboard/settings"); }} className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-white/5 text-sm text-gray-700 dark:text-gray-200 transition-colors flex items-center gap-3"><FiSettings className="text-indigo-600 dark:text-indigo-400" size={16}/> Account Settings</button>
                    <div className="border-t border-gray-100 dark:border-white/5 my-1"></div>
                    <button onClick={() => setIsAuth && setIsAuth(false)} className="w-full text-left px-4 py-3 hover:bg-red-500/10 text-sm text-red-500 transition-colors flex items-center gap-3"><FiLogOut size={16}/> Logout</button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto px-6 lg:px-10 pb-10 custom-scrollbar z-0">
          <Outlet />
        </main>
      </div>

      {/* MODALS LAYER */}
      <AnimatePresence>
        {showAddProjectModal && renderModal("Create New Project", () => setShowAddProjectModal(false), handleAddProject, (
          <>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Project Name</label>
              <input name="name" required type="text" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner" placeholder="e.g. Marketing Site" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Deadline</label>
              <input name="deadline" required type="date" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner" />
            </div>
          </>
        ))}

        {showAddTaskModal && renderModal("Create New Task", () => setShowAddTaskModal(false), handleAddTask, (
          <>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Task Title</label>
              <input name="title" required type="text" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner" placeholder="e.g. Design API schema" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 mb-1 block">Priority</label>
                <select name="priority" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner">
                  <option>High</option><option>Medium</option><option>Low</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1 block">User</label>
                <select name="user" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner">
                  <option value="u1">Alice Freeman</option>
                  <option value="u2">Bob Smith</option>
                  <option value="u3">Charlie Davis</option>
                </select>
              </div>
            </div>
          </>
        ))}

        {showInviteModal && renderModal("Invite Member", () => setShowInviteModal(false), handleInviteMembers, (
          <>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
              <input name="name" required type="text" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner" placeholder="E.g., David Miller" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Email</label>
              <input name="email" required type="email" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner" placeholder="david@company.com" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Role</label>
              <select name="role" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner">
                <option>Developer</option><option>Designer</option><option>Manager</option>
              </select>
            </div>
          </>
        ))}

        {showEditProfileModal && renderModal("Edit Profile", () => setShowEditProfileModal(false), handleEditProfile, (
          <>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
              <input name="name" defaultValue={currentUser.name} required type="text" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Email Address</label>
              <input name="email" defaultValue={currentUser.email} required type="email" className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner" />
            </div>
            <div>
              <label className="text-xs text-gray-400 mb-1 block">Short Bio</label>
              <textarea name="bio" defaultValue={currentUser.bio} className="w-full bg-[#0D0D12] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors text-sm shadow-inner h-24 resize-none" />
            </div>
          </>
        ))}

        {showReportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0D12]/80 backdrop-blur-sm">
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 30 }} className="bg-[#111116] border border-white/10 p-8 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.8)] w-full max-w-2xl flex flex-col max-h-[90vh] overflow-y-auto custom-scrollbar">
              <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
                <h2 className="text-2xl font-bold text-white flex items-center gap-2"><FiPieChart className="text-indigo-400" /> Performance Report</h2>
                <button onClick={() => setShowReportModal(false)} className="text-gray-500 hover:text-white transition-colors bg-white/5 p-2 rounded-full"><FiX size={20} /></button>
              </div>
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center py-24 gap-6">
                  <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
                  <p className="text-gray-400 text-sm animate-pulse tracking-wide">Compiling profile and project data...</p>
                </div>
              ) : reportData ? (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-8 text-sm text-gray-300 pb-4">
                   <div className="flex justify-between bg-white/5 px-4 py-3 rounded-xl border border-white/5">
                    <span className="flex flex-col"><span className="text-[10px] text-gray-500 uppercase tracking-wider">Date</span> <strong className="text-white text-base">{reportData.date}</strong></span>
                    <span className="flex flex-col text-right"><span className="text-[10px] text-gray-500 uppercase tracking-wider">Generated by</span> <strong className="text-white text-base">{reportData.user}</strong></span>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#16161D] p-5 rounded-2xl border border-white/5 flex flex-col items-center">
                       <p className="text-xs text-gray-500">Productivity</p>
                       <span className="text-3xl font-bold text-white">{reportData.metrics.productivity}</span>
                    </div>
                    <div className="bg-[#16161D] p-5 rounded-2xl border border-white/5 flex flex-col items-center">
                       <p className="text-xs text-gray-500">Active Tasks</p>
                       <span className="text-3xl font-bold text-indigo-400">{reportData.metrics.active}</span>
                    </div>
                  </div>
                  <div className="bg-[#16161D] p-5 rounded-2xl border border-white/5">
                    <h3 className="text-white font-bold mb-4 uppercase text-xs tracking-widest text-gray-500">Insights</h3>
                    <ul className="flex flex-col gap-2">
                       {reportData.insights.map((ins, i) => <li key={i} className="flex gap-2 items-center"><span className="w-1 h-1 bg-indigo-500 rounded-full"></span> {ins}</li>)}
                    </ul>
                  </div>
                  <button onClick={() => setShowReportModal(false)} className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-500/20 transition-all">Okay, Close</button>
                </motion.div>
              ) : null}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiUser, FiSettings, FiShield, FiChevronRight, FiChevronLeft, 
  FiCheck, FiBell, FiMoon, FiSun, FiLock, FiGlobe, FiDatabase,
  FiActivity, FiTarget, FiBriefcase, FiMail, FiFileText, FiPieChart, 
  FiUsers, FiCalendar, FiKey, FiCpu, FiLogOut, FiTrash2, FiEye, FiEyeOff, FiUpload, FiX
} from "react-icons/fi";
import { useStore } from "../store/useStore";

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } } };

// --- Premium UI Components ---

const GlassCard = ({ children, className = "", onClick, glowColor = "indigo" }) => {
  const glowStyles = {
    indigo: "group-hover:shadow-[0_0_40px_-10px_rgba(79,70,229,0.3)] border-indigo-500/10",
    emerald: "group-hover:shadow-[0_0_40px_-10px_rgba(16,185,129,0.3)] border-emerald-500/10",
    rose: "group-hover:shadow-[0_0_40px_-10px_rgba(244,63,94,0.3)] border-rose-500/10",
  };

  return (
    <motion.div 
      variants={item}
      whileHover={{ scale: 1.02 }}
      whileTap={onClick ? { scale: 0.98 } : {}}
      onClick={onClick}
      className={`relative overflow-hidden bg-[#111116]/60 backdrop-blur-xl border border-white/5 rounded-[32px] p-8 transition-all duration-500 group ${onClick ? 'cursor-pointer' : ''} ${glowStyles[glowColor]} ${className}`}
    >
      <div className={`absolute -inset-1 bg-gradient-to-br from-transparent via-transparent to-${glowColor}-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
};

const Toggle = ({ active, onToggle, label, sublabel }) => (
  <div className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5 hover:border-white/10 transition-all group">
    <div className="flex flex-col gap-1">
      <span className="text-sm font-bold text-white">{label}</span>
      <span className="text-xs text-gray-400">{sublabel}</span>
    </div>
    <button 
      type="button"
      onClick={onToggle}
      className={`w-14 h-8 rounded-full transition-all duration-500 relative flex items-center px-1 ${active ? 'bg-indigo-600 shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'bg-gray-800'}`}
    >
      <motion.div 
        animate={{ x: active ? 24 : 0 }}
        className="w-6 h-6 bg-white rounded-full shadow-lg"
      />
    </button>
  </div>
);

const InputField = ({ label, icon: Icon, error, ...props }) => {
  const [focused, setFocused] = useState(false);
  return (
    <div className="flex flex-col gap-2.5 w-full">
      <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-black pl-1">{label}</label>
      <div className={`flex items-center gap-3 bg-black/40 border transition-all duration-300 rounded-2xl px-5 py-4 ${error ? 'border-rose-500 ring-4 ring-rose-500/10' : focused ? 'border-indigo-500 ring-4 ring-indigo-500/10' : 'border-white/5 hover:border-white/10'}`}>
        {Icon && <Icon className={error ? "text-rose-400" : focused ? "text-indigo-400" : "text-gray-500"} size={18} />}
        <input 
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="bg-transparent border-none outline-none w-full text-white text-sm font-medium placeholder:text-gray-600"
          {...props}
        />
      </div>
      {error && <p className="text-[10px] text-rose-500 font-bold pl-1 mt-1">{error}</p>}
    </div>
  );
};

const Toast = ({ message, type = "success", onClose }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 20, scale: 0.9 }}
    className={`fixed bottom-10 right-10 z-[100] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 backdrop-blur-xl border ${type === 'success' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'}`}
  >
    {type === 'success' ? <FiCheck size={20} /> : <FiTrash2 size={20} />}
    <span className="text-sm font-bold">{message}</span>
    <button onClick={onClose} className="ml-4 opacity-50 hover:opacity-100 transition-opacity"><FiX size={16} /></button>
  </motion.div>
);

const ChangePasswordModal = ({ isOpen, onClose, onSave }) => {
  const [showPass, setShowPass] = useState({ current: false, new: false, confirm: false });
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onSave();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
       <motion.div 
         initial={{ opacity: 0, scale: 0.9, y: 30 }}
         animate={{ opacity: 1, scale: 1, y: 0 }}
         className="bg-[#111116] border border-white/10 p-8 rounded-[40px] w-full max-w-md shadow-[0_0_80px_rgba(0,0,0,0.5)]"
       >
         <h3 className="text-2xl font-black mb-2 italic">Rotate Access Key</h3>
         <p className="text-gray-500 text-xs font-medium mb-8">Ensure your session remains secure with advanced encryption.</p>
         
         <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="relative">
              <InputField label="Current Security Key" icon={FiLock} type={showPass.current ? "text" : "password"} required />
              <button type="button" onClick={() => setShowPass({...showPass, current: !showPass.current})} className="absolute right-5 bottom-4 text-gray-500"><FiEye size={18} /></button>
            </div>
            <div className="relative">
              <InputField label="New Encrypted Key" icon={FiKey} type={showPass.new ? "text" : "password"} required />
              <button type="button" onClick={() => setShowPass({...showPass, new: !showPass.new})} className="absolute right-5 bottom-4 text-gray-500"><FiEye size={18} /></button>
            </div>
            <div className="relative">
              <InputField label="Repeat New Key" icon={FiLock} type={showPass.confirm ? "text" : "password"} required />
              <button type="button" onClick={() => setShowPass({...showPass, confirm: !showPass.confirm})} className="absolute right-5 bottom-4 text-gray-500"><FiEye size={18} /></button>
            </div>

            <div className="flex gap-4 mt-4">
               <button type="button" onClick={onClose} className="flex-1 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl text-xs font-black uppercase tracking-widest transition-all">Cancel</button>
               <button type="submit" disabled={isLoading} className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 transition-all">
                 {isLoading ? "Updating..." : "Update Key"}
               </button>
            </div>
         </form>
       </motion.div>
    </div>
  );
};

// --- Main Settings Page ---

export default function Settings() {
  const { currentUser, updateProfile, isDarkMode, toggleTheme } = useStore();
  const [activeView, setActiveView] = useState("menu");
  const [saveStatus, setSaveStatus] = useState(null);
  const [isPassModalOpen, setIsPassModalOpen] = useState(false);
  const [toast, setToast] = useState(null);
  
  // Form State
  const [formData, setFormData] = useState({
    name: currentUser.name || "Alice Freeman",
    email: currentUser.email || "alice@arkia.io",
    role: currentUser.role || "Project Architect",
    location: "San Francisco, HQ",
    bio: currentUser.bio || "Lead product architect focusing on enterprise infrastructure.",
    avatar: currentUser.avatar || "A",
    avatarPreview: null
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Persistence simulation
    const savedData = localStorage.getItem('profile_data');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Identity Name is mandatory";
    if (!formData.role.trim()) newErrors.role = "Professional Role is mandatory";
    if (!formData.email.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)) newErrors.email = "Invalid corporate email format";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    if (!validate()) {
      setToast({ message: "Please correct the errors in the form", type: "error" });
      setTimeout(() => setToast(null), 3000);
      return;
    }

    setSaveStatus("saving");
    setTimeout(() => {
      // Mock save to store and localStorage
      updateProfile({
        name: formData.name,
        email: formData.email,
        role: formData.role,
        bio: formData.bio
      });
      localStorage.setItem('profile_data', JSON.stringify(formData));
      setSaveStatus("success");
      setToast({ message: "Profile synchronized with cloud infrastructure", type: "success" });
      setTimeout(() => {
        setSaveStatus(null);
        setToast(null);
      }, 3000);
    }, 1500);
  };

  const handleCancel = () => {
    const savedData = localStorage.getItem('profile_data');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    } else {
      setFormData({
        name: currentUser.name,
        email: currentUser.email,
        role: currentUser.role,
        location: "San Francisco, HQ",
        bio: currentUser.bio,
        avatar: currentUser.avatar,
        avatarPreview: null
      });
    }
    setErrors({});
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatarPreview: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResetAvatar = () => {
    setFormData(prev => ({ ...prev, avatarPreview: null }));
  };

  const handleViewChange = (view) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const menuItems = [
    { id: "profile", title: "Profile", sub: "Personal details & Role", icon: FiUser, color: "purple", glow: "indigo" },
    { id: "preferences", title: "Preferences", sub: "Interface & Theme", icon: FiSettings, color: "green", glow: "emerald" },
    { id: "security", title: "Security", sub: "Safety & Sessions", icon: FiShield, color: "red", glow: "rose" }
  ];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white p-6 lg:p-10 font-sans selection:bg-indigo-500/30">
      <AnimatePresence>
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
      </AnimatePresence>

      <ChangePasswordModal 
        isOpen={isPassModalOpen} 
        onClose={() => setIsPassModalOpen(false)} 
        onSave={() => {
          setIsPassModalOpen(false);
          setToast({ message: "Security key rotated successfully", type: "success" });
          setTimeout(() => setToast(null), 3000);
        }} 
      />

      <AnimatePresence mode="wait">
        {activeView === "menu" ? (
          <motion.div 
            key="menu"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="max-w-7xl mx-auto"
          >
            {/* Header */}
            <header className="mb-12">
              <h1 className="text-5xl font-black tracking-tight mb-4 bg-gradient-to-r from-white via-white to-white/40 bg-clip-text text-transparent italic">Settings</h1>
              <p className="text-lg text-indigo-400 font-medium tracking-wide">Control account behaviors and platform appearance</p>
            </header>

            {/* Grid */}
            <motion.div 
              variants={container}
              initial="hidden"
              animate="show"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {menuItems.map(m => (
                <GlassCard key={m.id} onClick={() => handleViewChange(m.id)} glowColor={m.glow} className="h-72 justify-between">
                  <div className="flex flex-col gap-8">
                    <div className={`w-16 h-16 rounded-[24px] bg-${m.color}-500/10 flex items-center justify-center shadow-2xl border border-${m.color}-500/20`}>
                      <m.icon className={`text-${m.color}-400`} size={32} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-white mb-2">{m.title}</h3>
                      <p className="text-gray-400 font-medium">{m.sub}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/40 group-hover:text-white transition-colors font-bold text-xs uppercase tracking-[0.2em] self-end">
                    Manage <FiChevronRight />
                  </div>
                </GlassCard>
              ))}
            </motion.div>

            {/* Extra Info: Activity Snippet */}
            <motion.div variants={item} className="mt-12 p-10 bg-indigo-500/5 border border-indigo-500/10 rounded-[32px]">
               <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-xl font-bold flex items-center gap-3"><FiActivity className="text-indigo-400" /> Recent Activity Log</h3>
                    <p className="text-xs text-gray-500 mt-1">Audit trail of your account infrastructure changes</p>
                  </div>
                  <button className="text-[10px] font-black uppercase tracking-widest text-indigo-400 hover:text-indigo-300 transition-colors">See Full History</button>
               </div>
               <div className="flex flex-col gap-4">
                  {[
                    { log: "Security credentials updated", time: "2 hours ago", icon: FiShield },
                    { log: "Dashboard theme preference toggled", time: "5 hours ago", icon: FiMoon },
                    { log: "New session detected from Chrome (Windows)", time: "1 day ago", icon: FiGlobe }
                  ].map((l, i) => (
                    <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 text-sm font-medium">
                       <l.icon className="text-indigo-400 shrink-0" size={16} />
                       <span className="flex-1 text-gray-300">{l.log}</span>
                       <span className="text-[10px] text-gray-500">{l.time}</span>
                    </div>
                  ))}
               </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="max-w-5xl mx-auto"
          >
            {/* Back Button */}
            <button 
              onClick={() => handleViewChange("menu")}
              className="flex items-center gap-3 text-gray-500 hover:text-white mb-10 transition-all font-black text-xs uppercase tracking-[0.3em] group"
            >
              <FiChevronLeft className="group-hover:-translate-x-1 transition-transform" size={18} /> Back to Dashboard
            </button>

            <GlassCard className="!p-0 !h-auto">
               {/* Detail Header */}
               <div className="p-10 border-b border-white/5 flex flex-col sm:flex-row sm:items-center justify-between bg-white/[0.02] gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shadow-xl border border-indigo-500/20">
                      {activeView === "profile" && <FiUser size={28} />}
                      {activeView === "preferences" && <FiSettings size={28} />}
                      {activeView === "security" && <FiShield size={28} />}
                    </div>
                    <div>
                      <h2 className="text-3xl font-black text-white">{activeView === "profile" ? "Profile Control Hub" : activeView.charAt(0).toUpperCase() + activeView.slice(1) + " Control Hub"}</h2>
                      <p className="text-gray-500 text-sm font-medium mt-1">Configure your workspace identity and security parameters.</p>
                    </div>
                  </div>
                  {saveStatus === 'success' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-6 py-3 rounded-2xl text-xs font-bold flex items-center gap-2">
                       <FiCheck /> Synchronized Successfully
                    </motion.div>
                  )}
               </div>

               <div className="p-10">
                  <form onSubmit={handleSave} className="flex flex-col gap-10">
                    
                    {/* PROFILE VIEW */}
                    {activeView === "profile" && (
                      <div className="flex flex-col gap-12">
                        {/* Avatar Section */}
                        <div className="flex flex-col md:flex-row md:items-center gap-10 p-10 bg-indigo-500/5 rounded-[40px] border border-indigo-500/10 group/avatar relative">
                           <div className="relative self-center shrink-0">
                                {formData.avatarPreview ? (
                                    <img src={formData.avatarPreview} alt="Profile" className="w-32 h-32 rounded-3xl object-cover shadow-2xl relative z-10 border-2 border-indigo-500" />
                                ) : (
                                    <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-5xl font-black text-white shadow-2xl relative z-10">
                                        {formData.avatar}
                                    </div>
                                )}
                              <div className="absolute -inset-2 bg-indigo-500/20 blur-xl rounded-full opacity-0 group-hover/avatar:opacity-100 transition-opacity"></div>
                           </div>
                           <div className="flex flex-col gap-4 text-center md:text-left flex-1">
                              <h4 className="text-2xl font-bold">Workspace Media</h4>
                              <p className="text-xs text-gray-500 max-w-sm leading-relaxed">Identity assets are synchronized across the MNC global directory. Supported formats: .JPG, .PNG (Max 2MB)</p>
                              <div className="flex items-center justify-center md:justify-start gap-3 mt-2 flex-wrap">
                                 <label className="cursor-pointer px-6 py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-indigo-600/20 flex items-center gap-3 active:scale-95 transition-all">
                                    <FiUpload size={14}/> Change Media
                                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                 </label>
                                 <button type="button" onClick={handleResetAvatar} className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">Reset Default</button>
                              </div>
                           </div>
                        </div>

                        {/* Form Inputs Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                           <InputField 
                              label="Full Identity Name" 
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              icon={FiUser} 
                              placeholder="e.g. Alice V. Freeman" 
                              error={errors.name}
                           />
                           <InputField 
                              label="Corporate Email (Read Only)" 
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              icon={FiMail} 
                              readOnly 
                              error={errors.email}
                           />
                           <InputField 
                              label="Professional Role" 
                              name="role"
                              value={formData.role}
                              onChange={handleInputChange}
                              icon={FiBriefcase} 
                              placeholder="e.g. Lead Product Architect" 
                              error={errors.role}
                           />
                           <InputField 
                              label="Workspace Location" 
                              name="location"
                              value={formData.location}
                              onChange={handleInputChange}
                              icon={FiGlobe} 
                              placeholder="e.g. San Francisco, HQ" 
                           />
                        </div>
                        
                        <div className="flex flex-col gap-2.5">
                           <label className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-black pl-1">Executive Bio</label>
                           <textarea 
                              name="bio"
                              value={formData.bio}
                              onChange={handleInputChange}
                              className="bg-black/40 border border-white/5 hover:border-white/10 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 rounded-2xl px-6 py-5 text-white text-sm font-medium h-40 resize-none outline-none transition-all leading-relaxed" 
                              placeholder="Describe your role and impact..."
                           />
                        </div>

                        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                           <div className="flex flex-col gap-1">
                               <h4 className="text-lg font-bold">Credential Security</h4>
                               <p className="text-xs text-gray-500">Your password was last updated 12 days ago.</p>
                           </div>
                           <button type="button" onClick={() => setIsPassModalOpen(true)} className="px-8 py-4 bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] hover:border-white/10 text-indigo-400 rounded-[20px] text-[10px] font-black uppercase tracking-[0.2em] transition-all flex items-center gap-3 group">
                              <FiLock className="group-hover:rotate-12 transition-transform" /> Change Password
                           </button>
                        </div>
                      </div>
                    )}

                    {/* PREFERENCES VIEW */}
                    {activeView === "preferences" && (
                      <div className="flex flex-col gap-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                           <div className="flex flex-col gap-6 p-8 bg-white/5 rounded-[32px] border border-white/5">
                              <h4 className="text-lg font-bold flex items-center gap-3"><FiMoon className="text-indigo-400" /> Interface Mode</h4>
                              <p className="text-xs text-gray-500">Optimize for high-focus or low-light environments.</p>
                              <div className="flex items-center gap-4">
                                 <button type="button" onClick={() => !isDarkMode && toggleTheme()} className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${isDarkMode ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/20 text-white' : 'bg-white/5 border-white/5 text-gray-500'}`}>Dark Mode</button>
                                 <button type="button" onClick={() => isDarkMode && toggleTheme()} className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${!isDarkMode ? 'bg-indigo-600 border-indigo-500 shadow-lg shadow-indigo-600/20 text-white' : 'bg-white/5 border-white/5 text-gray-500'}`}>Light Mode</button>
                              </div>
                           </div>

                           <div className="flex flex-col gap-6 p-8 bg-white/5 rounded-[32px] border border-white/5">
                              <h4 className="text-lg font-bold flex items-center gap-3"><FiGlobe className="text-indigo-400" /> System Language</h4>
                              <p className="text-xs text-gray-500">Localized interface and date formats.</p>
                              <select className="bg-black/40 border border-white/5 focus:border-indigo-500 rounded-2xl px-6 py-4 text-white text-sm font-medium outline-none transition-all appearance-none cursor-pointer">
                                 <option>English (US - Global)</option>
                                 <option>German (DE)</option>
                                 <option>Japanese (JP)</option>
                                 <option>French (FR)</option>
                              </select>
                           </div>
                        </div>

                        <div className="p-8 bg-indigo-500/5 rounded-[32px] border border-indigo-500/10">
                           <h4 className="text-lg font-bold mb-8 flex items-center gap-3"><FiBell className="text-indigo-400" /> Synchronization & Alerts</h4>
                           <div className="grid grid-cols-1 gap-4">
                              <Toggle label="Desktop Push Notifications" sublabel="Instant alerts for critical task mentions" active={true} onToggle={() => {}} />
                              <Toggle label="Weekly Intelligence Digest" sublabel="AI-generated report of your team's velocity" active={false} onToggle={() => {}} />
                              <Toggle label="Slack Integration Sync" sublabel="Real-time status updates in connected channels" active={true} onToggle={() => {}} />
                           </div>
                        </div>
                      </div>
                    )}

                    {/* SECURITY VIEW */}
                    {activeView === "security" && (
                      <div className="flex flex-col gap-12">
                        <div className="p-10 bg-indigo-500/5 rounded-[40px] border border-indigo-500/10 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden group">
                           <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                              <FiShield size={200} />
                           </div>
                           <div className="flex-1 z-10 text-center md:text-left">
                              <h3 className="text-3xl font-black mb-4">Two-Factor Authentication</h3>
                              <p className="text-sm text-gray-400 max-w-md leading-relaxed mb-8">Add a global layer of security by requiring a specialized hardware key or mobile biometric code at login.</p>
                              <button type="button" className="px-10 py-5 bg-rose-600 hover:bg-rose-500 text-white rounded-[24px] text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-rose-600/30 transition-all flex items-center gap-3 mx-auto md:mx-0">
                                 Enable Protection <FiChevronRight />
                              </button>
                           </div>
                           <div className="w-48 h-48 bg-white/5 rounded-full blur-3xl absolute -bottom-24 -left-24 opacity-20"></div>
                        </div>

                        <div className="flex flex-col gap-8">
                           <h4 className="text-sm font-black uppercase tracking-widest text-indigo-400 flex items-center gap-3"><FiDatabase className="text-indigo-400" /> Active Infrastructure Nodes</h4>
                           <div className="grid grid-cols-1 gap-4">
                              {[
                                { node: "Win11-Enterprise-HQ", type: "Chrome Browser", status: "Current Session", date: "Now", icon: FiGlobe },
                                { node: "iOS-Mobile-Unit-04", type: "Native Application", status: "Last active: Tokyo", date: "2 days ago", icon: FiSmartphone }
                              ].map((node, i) => (
                                <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-3xl border border-white/5 group hover:border-white/10 transition-all">
                                   <div className="flex items-center gap-5">
                                      <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-indigo-400 transition-colors">
                                         <node.icon size={24} />
                                      </div>
                                      <div>
                                         <p className="text-sm font-bold">{node.node}</p>
                                         <p className="text-[10px] text-gray-500 mt-1 uppercase tracking-widest">{node.type} • {node.status}</p>
                                      </div>
                                   </div>
                                   <button type="button" className="text-[10px] font-black text-rose-500 hover:text-rose-400 uppercase tracking-widest transition-colors">Revoke Access</button>
                                </div>
                              ))}
                           </div>
                        </div>
                      </div>
                    )}

                    {/* Form Actions */}
                    <div className="flex items-center justify-end gap-6 p-10 mt-6 border-t border-white/5 bg-white/[0.01]">
                       <button 
                        type="button" 
                        onClick={handleCancel}
                        className="px-8 py-4 text-gray-500 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] transition-colors"
                       >
                         Reset Changes
                       </button>
                       <button 
                        type="submit" 
                        disabled={saveStatus === 'saving'}
                        className="px-12 py-4 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-black rounded-[24px] text-[10px] uppercase tracking-[0.3em] transition-all shadow-2xl shadow-indigo-600/30 flex items-center gap-3 disabled:opacity-50 disabled:active:scale-100"
                       >
                         {saveStatus === 'saving' ? (
                           <>
                             <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                             <span>Applying Credentials...</span>
                           </>
                         ) : (
                           "Synchronize Hub"
                         )}
                       </button>
                    </div>

                  </form>
               </div>
            </GlassCard>

            <div className="mt-12 flex justify-between items-center text-gray-600 font-medium text-[10px] uppercase tracking-widest px-8">
               <p>© 2026 PMS Enterprise Infrastructure</p>
               <div className="flex gap-8">
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-white transition-colors">Security Infrastructure</a>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiSearch, FiFilter, FiMoreVertical, FiPaperclip, FiSmile, 
  FiMic, FiSend, FiCheck, FiCheckCircle, FiChevronRight,
  FiPlus, FiPhone, FiVideo, FiInfo, FiHash, FiUser, FiImage, FiFile
} from "react-icons/fi";
import { useStore } from "../store/useStore";

// --- Framer Motion Variants ---
const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0 } };
const messageAnim = { hidden: { opacity: 0, y: 10, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1 } };

// --- Sub-components ---

const Avatar = ({ user, size = "md", status = null }) => {
  const sizes = { sm: "w-8 h-8 text-[10px]", md: "w-12 h-12 text-sm", lg: "w-16 h-16 text-xl" };
  const statusColors = { online: "bg-emerald-500", offline: "bg-gray-500", away: "bg-amber-500" };

  return (
    <div className="relative shrink-0">
      <div className={`${sizes[size]} rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-black text-white shadow-lg overflow-hidden border border-white/10 uppercase tracking-widest`}>
        {user?.avatar || '?'}
      </div>
      {status && (
        <span className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-[#0B0F19] ${statusColors[status] || 'bg-gray-500'}`} />
      )}
    </div>
  );
};

const ThreadCard = ({ thread, active, onClick, users }) => {
  const otherUser = users.find(u => u.id === thread.participants.find(p => p !== 'u1')) || users[0];
  const isGroup = thread.type === 'group';
  const name = isGroup ? thread.name : otherUser.name;
  const avatarChar = isGroup ? thread.name.charAt(0) : otherUser.avatar;

  return (
    <motion.div 
      variants={item}
      onClick={onClick}
      className={`px-5 py-5 rounded-[24px] cursor-pointer transition-all duration-300 flex items-center gap-4 group relative overflow-hidden ${active ? "bg-indigo-600/10 border border-indigo-500/20 shadow-lg shadow-indigo-600/5 scale-[1.02]" : "hover:bg-white/5 border border-transparent hover:border-white/5"}`}
    >
      {active && <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-indigo-500 rounded-r-full shadow-[0_0_10px_rgba(79,70,229,0.5)]"></div>}
      <Avatar user={{ avatar: avatarChar }} status={isGroup ? null : "online"} />
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <h4 className="font-bold text-sm text-gray-200 truncate">{name}</h4>
          <span className="text-[10px] text-gray-500 font-medium">{thread.timestamp}</span>
        </div>
        <div className="flex justify-between items-center">
          <p className={`text-xs truncate ${thread.unreadCount > 0 ? "text-indigo-300 font-bold" : "text-gray-500 font-medium"}`}>{thread.lastMessage}</p>
          {thread.unreadCount > 0 && (
            <span className="w-5 h-5 rounded-lg bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold shadow-lg shadow-indigo-600/30">{thread.unreadCount}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const MessageBubble = ({ message, isSelf }) => (
  <motion.div 
    variants={messageAnim}
    className={`flex flex-col max-w-[75%] ${isSelf ? "items-end ml-auto" : "items-start mr-auto"}`}
  >
    <div className={`px-5 py-3.5 rounded-[24px] text-sm leading-relaxed shadow-sm  ${isSelf ? "bg-indigo-600 text-white rounded-br-none border border-indigo-500/20" : "bg-white/5 text-gray-200 rounded-bl-none border border-white/5 hover:border-white/10 transition-colors"}`}>
      {message.text}
    </div>
    <div className="flex items-center gap-2 mt-2 px-1 text-[10px] font-medium text-gray-500 uppercase tracking-widest">
      <span>{message.timestamp}</span>
      {isSelf && (
        <span className="text-indigo-400">
          {message.status === 'read' ? <FiCheckCircle size={12} /> : <FiCheck size={12} />}
        </span>
      )}
    </div>
  </motion.div>
);

// --- Main Page Component ---

export default function Messages() {
  const { threads, messages, activeThreadId, setActiveThread, addMessage, users } = useStore();
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const scrollRef = useRef(null);

  const activeThread = threads.find(t => t.id === activeThreadId) || threads[0];
  const activeMessages = messages.filter(m => m.threadId === activeThreadId);
  const otherUser = users.find(u => u.id === activeThread.participants.find(p => p !== 'u1')) || users[0];

  useEffect(() => {
    if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [activeMessages, activeThreadId]);

  const handleSendMessage = (e) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    addMessage({
      threadId: activeThreadId,
      senderId: 'u1',
      text: inputText,
      timestamp: time
    });
    setInputText("");
    
    // Simulate auto-reply logic
    if (inputText.toLowerCase().includes("hello") || inputText.toLowerCase().includes("hi")) {
        setTimeout(() => {
            setIsTyping(true);
            setTimeout(() => {
                setIsTyping(false);
                addMessage({
                    threadId: activeThreadId,
                    senderId: otherUser.id,
                    text: "Greetings! How can I assist you with the project today?",
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                });
            }, 1500);
        }, 800);
    }
  };

  const filteredThreads = threads.filter(th => {
    const name = th.type === 'group' ? th.name : users.find(u => u.id === th.participants.find(p => p !== 'u1'))?.name;
    return name?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="w-full h-[calc(100vh-140px)] flex flex-col pt-2">
      <div className="flex-1 flex gap-6 overflow-hidden">
        
        {/* THREAD LIST (LEFT SIDEBAR) */}
        <div className="w-full md:w-80 lg:w-96 flex flex-col gap-6 shrink-0 h-full">
           <div className="flex flex-col gap-4">
              <h1 className="text-3xl font-black text-white">Messages</h1>
              <p className="text-xs text-indigo-400/60 font-black uppercase tracking-[0.2em]">Team Communication Suite</p>
           </div>

           <div className="relative group">
              <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-indigo-400 transition-colors" />
              <input 
                type="text" 
                placeholder="Find users or intel..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black/40 border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-sm text-white placeholder:text-gray-600 outline-none focus:border-indigo-500/50 focus:ring-4 focus:ring-indigo-500/10 transition-all"
              />
           </div>

           <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col gap-2 pr-1">
              <motion.div initial="hidden" animate="show" variants={container} className="flex flex-col gap-2">
                 {filteredThreads.map(th => (
                   <ThreadCard 
                     key={th.id} 
                     thread={th} 
                     active={activeThreadId === th.id} 
                     onClick={() => setActiveThread(th.id)}
                     users={users}
                   />
                 ))}
              </motion.div>
           </div>
        </div>

        {/* CHAT PANEL (MAIN) */}
        <div className="flex-1 bg-white/[0.03] border border-white/5 rounded-[40px] flex flex-col overflow-hidden relative shadow-2xl">
           <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.02] to-transparent pointer-events-none"></div>
           
           {/* Chat Header */}
           <div className="px-8 py-6 border-b border-white/5 bg-black/20 backdrop-blur-md flex justify-between items-center z-10">
              <div className="flex items-center gap-5">
                 <Avatar user={{ avatar: otherUser.avatar }} status="online" />
                 <div>
                    <h3 className="text-lg font-black text-white">{activeThread.type === 'group' ? activeThread.name : otherUser.name}</h3>
                    <p className="text-[10px] text-indigo-400/80 font-black tracking-widest uppercase mt-0.5">
                       {activeThread.type === 'group' ? "Team Collaboration Node" : "Individual Security Node • Online"}
                    </p>
                 </div>
              </div>
              <div className="flex items-center gap-4">
                 <button className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-all border border-transparent hover:border-white/10"><FiPhone size={18} /></button>
                 <button className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-all border border-transparent hover:border-white/10"><FiVideo size={18} /></button>
                 <button className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-all border border-transparent hover:border-white/10"><FiMoreVertical size={18} /></button>
              </div>
           </div>

           {/* Message Area */}
           <div 
             ref={scrollRef}
             className="flex-1 overflow-y-auto custom-scrollbar px-8 py-10 flex flex-col gap-8 scroll-smooth"
           >
              <AnimatePresence mode="popLayout">
                 {activeMessages.map((m, i) => (
                   <MessageBubble key={m.id} message={m} isSelf={m.senderId === 'u1'} />
                 ))}
                 {isTyping && (
                   <motion.div 
                     initial={{ opacity: 0, x: -10 }}
                     animate={{ opacity: 1, x: 0 }}
                     className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-indigo-400/60 ml-2"
                   >
                     <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                        <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                     </div>
                     {otherUser.name} is drafting...
                   </motion.div>
                 )}
              </AnimatePresence>
           </div>

           {/* Input Section */}
           <div className="p-8 bg-black/20 backdrop-blur-xl border-t border-white/5 z-10">
              <form onSubmit={handleSendMessage} className="flex items-center gap-5">
                 <div className="flex items-center gap-2">
                    <button type="button" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-all"><FiPaperclip size={20}/></button>
                    <button type="button" className="w-12 h-12 rounded-2xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 transition-all"><FiSmile size={20}/></button>
                 </div>
                 <div className="flex-1 relative">
                    <input 
                      type="text" 
                      placeholder="Type a secure message..." 
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-2xl py-4.5 px-6 text-sm text-white placeholder:text-gray-600 outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <FiMic className="text-gray-600 hover:text-indigo-400 cursor-pointer transition-colors" size={18} />
                    </div>
                 </div>
                 <button 
                   type="submit" 
                   disabled={!inputText.trim()}
                   className="w-14 h-14 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:bg-gray-800 disabled:cursor-not-allowed rounded-[22px] flex items-center justify-center text-white shadow-xl shadow-indigo-600/20 active:scale-90 transition-all"
                 >
                    <FiSend size={22} />
                 </button>
              </form>
              <div className="flex justify-between items-center mt-4 px-2">
                 <p className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">End-to-End Encrypted via RSA-4096</p>
                 <p className="text-[9px] font-bold text-indigo-400/60 uppercase tracking-widest">Press Enter to Transmit</p>
              </div>
           </div>
        </div>

        {/* INFO PANEL (RIGHT - OPTIONAL/DESKTOP) */}
        <div className="hidden lg:flex w-72 flex-col gap-8 shrink-0">
           <div className="bg-white/[0.03] border border-white/5 rounded-[32px] p-8 flex flex-col items-center text-center">
              <Avatar user={{ avatar: otherUser.avatar }} size="lg" />
              <h4 className="text-xl font-black text-white mt-6">{activeThread.type === 'group' ? activeThread.name : otherUser.name}</h4>
              <p className="text-xs text-indigo-400 font-bold uppercase tracking-widest mt-1">{otherUser.role}</p>
              
              <div className="w-full h-px bg-white/5 my-8"></div>
              
              <div className="w-full flex flex-col gap-5 text-left">
                 <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Global Location</span>
                    <span className="text-sm font-medium text-gray-300">San Francisco, CA (HQ)</span>
                 </div>
                 <div className="flex flex-col gap-1.5">
                    <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Local Time</span>
                    <span className="text-sm font-medium text-gray-300">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} PST</span>
                 </div>
              </div>
           </div>

           <div className="bg-indigo-500/5 border border-indigo-500/10 rounded-[32px] p-8">
              <div className="flex justify-between items-center mb-6">
                 <h5 className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Shared Artifacts</h5>
                 <button className="text-[10px] text-indigo-400 font-black uppercase tracking-widest hover:text-indigo-300">See All</button>
              </div>
              <div className="flex flex-col gap-4">
                 <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-indigo-400 transition-colors"><FiImage size={18}/></div>
                    <span className="text-xs font-medium text-gray-400 group-hover:text-gray-200 transition-colors">branding_assets_v2.zip</span>
                 </div>
                 <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-500 group-hover:text-indigo-400 transition-colors"><FiFile size={18}/></div>
                    <span className="text-xs font-medium text-gray-400 group-hover:text-gray-200 transition-colors">sprint_roadmap_q2.pdf</span>
                 </div>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}

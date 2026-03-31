import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCalendar, FiClock, FiPlus, FiX, FiChevronLeft, FiChevronRight,
  FiVideo, FiUsers, FiEdit2, FiTrash2, FiMapPin, FiBell, FiTag,
  FiFilter, FiCheck, FiAlertCircle, FiZap, FiRepeat
} from "react-icons/fi";

// ─── Helpers ───────────────────────────────────────────────────────────────────
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS   = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}
function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

// ─── Event Data ────────────────────────────────────────────────────────────────
const EVENTS = [
  {
    id: "e1",
    title: "Sprint Planning",
    description: "Initial project kickoff and roadmap task distribution across all active initiatives.",
    date: "2026-03-25", time: "10:00 AM", duration: "2h",
    type: "meeting", priority: "high", project: "Website Redesign",
    location: "Google Meet", online: true,
    participants: ["A","B","C","D"],
    color: "#6366f1", colorBg: "bg-indigo-500/10", colorText: "text-indigo-400", colorBorder: "border-indigo-500/20",
    reminder: true, recurrence: "weekly",
    tags: ["Sprint", "Planning"],
  },
  {
    id: "e2",
    title: "Design System Review",
    description: "Reviewing the updated component library with the design and engineering team.",
    date: "2026-03-26", time: "2:00 PM", duration: "1h 30m",
    type: "review", priority: "medium", project: "Internal Dashboard",
    location: "Figma + Zoom", online: true,
    participants: ["C","F","A"],
    color: "#10b981", colorBg: "bg-emerald-500/10", colorText: "text-emerald-400", colorBorder: "border-emerald-500/20",
    reminder: false, recurrence: null,
    tags: ["Design", "UI"],
  },
  {
    id: "e3",
    title: "Q1 Deadline — Website",
    description: "Final delivery milestone for the Website Redesign project. All assets must be shipped.",
    date: "2026-03-28", time: "11:59 PM", duration: "—",
    type: "milestone", priority: "high", project: "Website Redesign",
    location: null, online: false,
    participants: ["A","B","C","D","E"],
    color: "#f59e0b", colorBg: "bg-amber-500/10", colorText: "text-amber-400", colorBorder: "border-amber-500/20",
    reminder: true, recurrence: null,
    tags: ["Milestone", "Deadline"],
  },
  {
    id: "e4",
    title: "Mobile App Kickoff",
    description: "Kick off the Mobile App V2 initiative. Define scope, sprints, and engineering assignments.",
    date: "2026-03-31", time: "9:30 AM", duration: "3h",
    type: "meeting", priority: "high", project: "Mobile App V2",
    location: "Boardroom A", online: false,
    participants: ["A","B","E"],
    color: "#8b5cf6", colorBg: "bg-violet-500/10", colorText: "text-violet-400", colorBorder: "border-violet-500/20",
    reminder: true, recurrence: null,
    tags: ["Kickoff", "Mobile"],
  },
  {
    id: "e5",
    title: "Security Audit",
    description: "Annual security review of the infrastructure, auth flows, and API endpoints.",
    date: "2026-04-03", time: "10:00 AM", duration: "4h",
    type: "audit", priority: "medium", project: "Legacy API Migration",
    location: "Remote", online: true,
    participants: ["E","D"],
    color: "#ef4444", colorBg: "bg-rose-500/10", colorText: "text-rose-400", colorBorder: "border-rose-500/20",
    reminder: false, recurrence: null,
    tags: ["Security", "Compliance"],
  },
  {
    id: "e6",
    title: "Team Retrospective",
    description: "End-of-sprint retrospective to collect feedback, identify blockers, and plan improvements.",
    date: "2026-04-05", time: "4:00 PM", duration: "1h",
    type: "meeting", priority: "low", project: "Website Redesign",
    location: "Google Meet", online: true,
    participants: ["A","B","C","D","E","F"],
    color: "#06b6d4", colorBg: "bg-cyan-500/10", colorText: "text-cyan-400", colorBorder: "border-cyan-500/20",
    reminder: false, recurrence: "bi-weekly",
    tags: ["Retro", "Team"],
  },
];

const TYPE_CONFIG = {
  meeting:   { label: "Meeting",   icon: FiVideo,        color: "text-indigo-400", bg: "bg-indigo-500/10"  },
  review:    { label: "Review",    icon: FiEdit2,        color: "text-emerald-400",bg: "bg-emerald-500/10" },
  milestone: { label: "Milestone", icon: FiZap,          color: "text-amber-400",  bg: "bg-amber-500/10"   },
  audit:     { label: "Audit",     icon: FiAlertCircle,  color: "text-rose-400",   bg: "bg-rose-500/10"    },
};

const PRIORITY_BADGE = {
  high:   "text-rose-400 bg-rose-400/10 border-rose-400/20",
  medium: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  low:    "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
};

const FILTER_TYPES = ["All", "Meeting", "Review", "Milestone", "Audit"];
const FILTER_PRIORITY = ["All", "High", "Medium", "Low"];

// ─── Animations ────────────────────────────────────────────────────────────────
const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
const cardV = { hidden: { opacity: 0, x: -20 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 260, damping: 24 } } };

// ─── Sub-components ────────────────────────────────────────────────────────────
function EventTypeIcon({ type, size = 18 }) {
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.meeting;
  const Icon = cfg.icon;
  return (
    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${cfg.bg}`}>
      <Icon size={size} className={cfg.color} />
    </div>
  );
}

function ParticipantAvatars({ list, max = 4 }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex -space-x-2">
        {list.slice(0, max).map((p, i) => (
          <div key={i}
            className="w-6 h-6 rounded-full border-2 border-[#111116] flex items-center justify-center text-[9px] font-black text-white"
            style={{ background: `hsl(${i * 55 + 220}, 70%, 55%)` }}
          >{p}</div>
        ))}
        {list.length > max && (
          <div className="w-6 h-6 rounded-full border-2 border-[#111116] bg-white/10 flex items-center justify-center text-[9px] font-black text-gray-400">
            +{list.length - max}
          </div>
        )}
      </div>
      <span className="text-[10px] font-bold text-gray-500 ml-1">{list.length} people</span>
    </div>
  );
}

// ─── Event Card ────────────────────────────────────────────────────────────────
function EventCard({ event, onClick }) {
  const fmt = new Date(event.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  const isToday = event.date === new Date().toISOString().split("T")[0];

  return (
    <motion.div
      variants={cardV}
      onClick={() => onClick(event)}
      whileHover={{ scale: 1.02, y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative flex gap-4 bg-white/[0.03] dark:bg-[#111116] border border-white/[0.06]
                 rounded-[24px] p-5 cursor-pointer overflow-hidden
                 shadow-[0_2px_20px_rgba(0,0,0,0.2)]
                 hover:shadow-[0_8px_40px_rgba(99,102,241,0.12)]
                 hover:border-white/10 backdrop-blur-xl transition-all duration-300"
    >
      {/* Left color bar */}
      <div className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full" style={{ background: event.color }} />

      {/* Ambient glow */}
      <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
           style={{ background: event.color }} />

      <EventTypeIcon type={event.type} />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-3 mb-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-black text-white leading-tight tracking-tight">{event.title}</h3>
            {isToday && (
              <span className="px-2 py-0.5 text-[9px] font-black uppercase tracking-widest rounded-full bg-indigo-600 text-white">TODAY</span>
            )}
            {event.reminder && <FiBell size={12} className="text-amber-400 shrink-0" />}
            {event.recurrence && <FiRepeat size={11} className="text-gray-500 shrink-0" />}
          </div>
          <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-lg border shrink-0 ${PRIORITY_BADGE[event.priority]}`}>
            {event.priority}
          </span>
        </div>

        <p className="text-[12px] text-gray-400 leading-relaxed line-clamp-2 mb-3">{event.description}</p>

        <div className="flex flex-wrap items-center gap-3">
          {/* Date/time badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/8 text-[11px] font-bold text-gray-300">
            <FiCalendar size={11} className="text-indigo-400" />
            <span className="uppercase tracking-wide">{fmt}</span>
            <span className="text-gray-600">•</span>
            <FiClock size={11} className="text-indigo-400" />
            <span>{event.time}</span>
          </div>

          {/* Duration */}
          {event.duration !== "—" && (
            <span className="text-[11px] text-gray-500 font-bold">{event.duration}</span>
          )}

          {/* Location */}
          {event.location && (
            <div className="flex items-center gap-1 text-[11px] text-gray-500 font-bold">
              {event.online ? <FiVideo size={11} className="text-emerald-400" /> : <FiMapPin size={11} className="text-gray-500" />}
              {event.location}
            </div>
          )}

          {/* Tags */}
          {event.tags.map(t => (
            <span key={t} className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-lg bg-white/5 text-gray-500 border border-white/5">{t}</span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
          <ParticipantAvatars list={event.participants} />
          <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{event.project}</span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Detail Panel ──────────────────────────────────────────────────────────────
function DetailPanel({ event, onClose }) {
  const fmt = new Date(event.date).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  const TypeIcon = (TYPE_CONFIG[event.type] || TYPE_CONFIG.meeting).icon;

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed right-0 top-0 h-full w-full max-w-[420px] bg-[#0D0D14]/96 backdrop-blur-2xl border-l border-white/8 z-50 flex flex-col shadow-2xl"
    >
      {/* Top color strip */}
      <div className="h-1.5 w-full rounded-t-none" style={{ background: `linear-gradient(90deg, ${event.color}, transparent)` }} />

      {/* Header */}
      <div className="flex items-start justify-between px-6 py-5 border-b border-white/8">
        <div className="flex items-center gap-3">
          <EventTypeIcon type={event.type} />
          <div>
            <h2 className="font-black text-white text-lg leading-tight">{event.title}</h2>
            <p className="text-[11px] font-bold uppercase tracking-widest mt-0.5" style={{ color: event.color }}>
              {TYPE_CONFIG[event.type]?.label}
            </p>
          </div>
        </div>
        <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white transition-all">
          <FiX size={18} />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-5 custom-scrollbar">
        {/* Description */}
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-5">
          <p className="text-sm text-gray-300 leading-relaxed">{event.description}</p>
        </div>

        {/* Metadata rows */}
        <div className="flex flex-col gap-0">
          {[
            { icon: FiCalendar, label: "Date",     value: fmt                                     },
            { icon: FiClock,    label: "Time",     value: `${event.time} · ${event.duration}`     },
            { icon: FiTag,      label: "Project",  value: event.project                           },
            { icon: event.online ? FiVideo : FiMapPin, label: "Location", value: event.location || "No location set" },
            { icon: FiRepeat,   label: "Recurrence", value: event.recurrence || "No recurrence"  },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-4 py-3.5 border-b border-white/[0.04] last:border-0">
              <Icon size={15} className="text-gray-500 shrink-0" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-gray-500 w-20 shrink-0">{label}</span>
              <span className="text-sm font-semibold text-gray-200 truncate">{value}</span>
            </div>
          ))}
        </div>

        {/* Priority + Reminder */}
        <div className="flex gap-3">
          <div className={`flex-1 flex items-center gap-2 px-4 py-3 rounded-2xl border text-xs font-black uppercase tracking-widest ${PRIORITY_BADGE[event.priority]}`}>
            <FiAlertCircle size={14} /> {event.priority} priority
          </div>
          {event.reminder && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-2xl border border-amber-400/20 bg-amber-400/10 text-amber-400 text-xs font-black uppercase tracking-widest">
              <FiBell size={14} /> Reminder set
            </div>
          )}
        </div>

        {/* Tags */}
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3">Tags</p>
          <div className="flex flex-wrap gap-2">
            {event.tags.map(t => (
              <span key={t} className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-xl border border-white/10 bg-white/5 text-gray-300">{t}</span>
            ))}
          </div>
        </div>

        {/* Participants */}
        <div>
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-3">Participants</p>
          <div className="flex flex-wrap gap-3">
            {event.participants.map((p, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/5 border border-white/8 rounded-xl px-3 py-2">
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-black text-white"
                     style={{ background: `hsl(${i * 55 + 220}, 70%, 55%)` }}>{p}</div>
                <span className="text-xs text-gray-400 font-bold">Member {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-5 border-t border-white/8 flex gap-3">
        {event.online && (
          <button className="flex-1 py-3 rounded-2xl text-white text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
                  style={{ background: event.color }}>
            <FiVideo size={14} /> Join Meeting
          </button>
        )}
        <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-white/8 hover:bg-white/15 text-gray-300 border border-white/8 text-xs font-black uppercase tracking-widest transition-all active:scale-95">
          <FiEdit2 size={14} />
        </button>
        <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-400/20 text-xs font-black uppercase tracking-widest transition-all active:scale-95">
          <FiTrash2 size={14} />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Add Event Modal ──────────────────────────────────────────────────────────
function AddEventModal({ onClose }) {
  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setDone(true); setTimeout(onClose, 1000); }, 1200);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.9, opacity: 0, y: 20 }}
        onClick={e => e.stopPropagation()}
        className="bg-[#111116] border border-white/10 rounded-3xl shadow-2xl w-full max-w-md p-7 flex flex-col gap-5"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-white">New Event</h2>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white transition-all">
            <FiX size={18} />
          </button>
        </div>

        {done ? (
          <div className="flex flex-col items-center py-10 gap-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center">
              <FiCheck size={32} className="text-emerald-400" />
            </div>
            <p className="text-white font-black text-lg">Event Created!</p>
          </div>
        ) : loading ? (
          <div className="flex flex-col items-center py-10 gap-4">
            <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin" />
            <p className="text-gray-400 text-sm animate-pulse">Scheduling event…</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {[
              { name: "title",   label: "Event Title",   type: "text",           placeholder: "E.g. Sprint Planning"    },
              { name: "date",    label: "Date",           type: "date",           placeholder: ""                        },
              { name: "time",    label: "Time",           type: "time",           placeholder: ""                        },
              { name: "project", label: "Project",        type: "text",           placeholder: "E.g. Website Redesign"   },
            ].map(({ name, label, type, placeholder }) => (
              <div key={name} className="flex flex-col gap-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">{label}</label>
                <input name={name} type={type} placeholder={placeholder} required
                  className="bg-[#0D0D12] border border-white/8 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-2 focus:ring-indigo-500/20 transition-all placeholder-gray-600" />
              </div>
            ))}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Event Type</label>
              <select name="type" className="bg-[#0D0D12] border border-white/8 rounded-2xl px-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500/50 transition-all">
                {["meeting","review","milestone","audit"].map(t => (
                  <option key={t} value={t} className="capitalize">{t}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="w-full py-3.5 mt-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black uppercase tracking-widest text-sm transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
              Create Event
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

// ─── Mini Calendar ─────────────────────────────────────────────────────────────
function MiniCalendar({ events }) {
  const today = new Date();
  const [cur, setCur] = useState({ year: today.getFullYear(), month: today.getMonth() });

  const daysInMonth  = getDaysInMonth(cur.year, cur.month);
  const firstDay     = getFirstDayOfMonth(cur.year, cur.month);
  const eventDates   = new Set(events.map(e => {
    const d = new Date(e.date);
    return d.getFullYear() === cur.year && d.getMonth() === cur.month ? d.getDate() : null;
  }).filter(Boolean));

  const cells = [...Array(firstDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <div className="bg-white/[0.03] dark:bg-[#111116] border border-white/[0.06] rounded-[28px] p-6 flex flex-col gap-4">
      {/* Month nav */}
      <div className="flex items-center justify-between">
        <button onClick={() => setCur(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { ...c, month: c.month - 1 })}
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
          <FiChevronLeft size={16} />
        </button>
        <p className="text-sm font-black text-white">{MONTHS[cur.month]} {cur.year}</p>
        <button onClick={() => setCur(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { ...c, month: c.month + 1 })}
                className="w-8 h-8 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all">
          <FiChevronRight size={16} />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {DAYS.map(d => <span key={d} className="text-[10px] font-black text-gray-600 uppercase">{d}</span>)}
      </div>

      {/* Cells */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />;
          const isToday    = day === today.getDate() && cur.month === today.getMonth() && cur.year === today.getFullYear();
          const hasEvent   = eventDates.has(day);
          return (
            <div key={day}
              className={`aspect-square flex flex-col items-center justify-center rounded-xl text-[12px] font-black relative transition-all cursor-pointer
                ${isToday ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30" : "text-gray-400 hover:bg-white/8 hover:text-white"}`}
            >
              {day}
              {hasEvent && !isToday && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-indigo-400" />
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 pt-2 border-t border-white/5">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-indigo-400" />
          <span className="text-[10px] text-gray-500 font-bold">Has events</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-indigo-600" />
          <span className="text-[10px] text-gray-500 font-bold">Today</span>
        </div>
      </div>
    </div>
  );
}

// ─── Upcoming Timeline strip ───────────────────────────────────────────────────
function TimelineStrip({ events }) {
  return (
    <div className="bg-white/[0.03] dark:bg-[#111116] border border-white/[0.06] rounded-[28px] p-6 flex flex-col gap-4">
      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">Upcoming</p>
      <div className="flex flex-col gap-3">
        {events.slice(0, 5).map(ev => {
          const d = new Date(ev.date);
          return (
            <div key={ev.id} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: ev.color }} />
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-black text-white truncate">{ev.title}</p>
                <p className="text-[10px] text-gray-500 font-bold">
                  {d.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · {ev.time}
                </p>
              </div>
              <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-lg border ${PRIORITY_BADGE[ev.priority]}`}>{ev.priority}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export function CalendarPage() {
  const [selected,    setSelected]    = useState(null);
  const [showAdd,     setShowAdd]     = useState(false);
  const [view,        setView]        = useState("week");
  const [typeFilter,  setTypeFilter]  = useState("All");
  const [priFilter,   setPriFilter]   = useState("All");
  const [search,      setSearch]      = useState("");

  const filtered = EVENTS.filter(e => {
    const matchType = typeFilter === "All" || e.type === typeFilter.toLowerCase();
    const matchPri  = priFilter  === "All" || e.priority === priFilter.toLowerCase();
    const matchSrch = e.title.toLowerCase().includes(search.toLowerCase());
    return matchType && matchPri && matchSrch;
  });

  // Group by date
  const grouped = filtered.reduce((acc, ev) => {
    const key = ev.date;
    if (!acc[key]) acc[key] = [];
    acc[key].push(ev);
    return acc;
  }, {});
  const sortedDates = Object.keys(grouped).sort();

  return (
    <div className="w-full flex flex-col pt-4 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-2">Calendar</h1>
          <p className="text-sm text-gray-400 font-medium">Upcoming critical milestones and project synchronization</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black rounded-2xl shadow-lg shadow-indigo-600/20 transition-all active:scale-95 self-start md:self-auto"
        >
          <FiPlus size={16} /> Add Event
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <FiCalendar size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search events…"
            className="w-full bg-white/5 dark:bg-[#111116] border border-white/8 rounded-2xl pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all"
          />
        </div>

        {/* View toggle */}
        <div className="flex bg-white/5 dark:bg-[#111116] border border-white/8 rounded-2xl p-1 gap-1">
          {["day","week","month"].map(v => (
            <button key={v} onClick={() => setView(v)}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all
                ${view === v ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-gray-500 hover:text-white"}`}
            >{v}</button>
          ))}
        </div>

        {/* Filter */}
        <button className="flex items-center gap-2 px-4 py-3 bg-white/5 dark:bg-[#111116] border border-white/8 rounded-2xl text-sm font-bold text-gray-500 hover:text-white transition-all">
          <FiFilter size={15} /> Filter
        </button>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex gap-2 flex-wrap">
          {FILTER_TYPES.map(t => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-wider transition-all border
                ${typeFilter === t ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20" : "bg-white/5 text-gray-500 border-white/8 hover:text-white"}`}
            >{t}</button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap ml-auto">
          {FILTER_PRIORITY.map(p => (
            <button key={p} onClick={() => setPriFilter(p)}
              className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-wider transition-all border
                ${priFilter === p ? "bg-white/10 text-white border-white/20" : "bg-white/5 text-gray-500 border-white/8 hover:text-white"}`}
            >{p}</button>
          ))}
        </div>
      </div>

      {/* Main layout */}
      <div className="flex gap-8 items-start">
        {/* Event list (left, 2/3) */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-32 gap-4">
              <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center">
                <FiCalendar size={36} className="text-gray-700" />
              </div>
              <p className="text-white font-black text-lg">No events found</p>
              <p className="text-gray-500 text-sm">Try adjusting your filters or add a new event.</p>
              <button onClick={() => setShowAdd(true)} className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-sm font-black mt-2 hover:bg-indigo-500 transition-all">
                <FiPlus className="inline mr-2" />Add Event
              </button>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-8">
              {sortedDates.map(dateKey => {
                const d   = new Date(dateKey);
                const fmt = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
                const isToday = dateKey === new Date().toISOString().split("T")[0];
                return (
                  <div key={dateKey}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-black shrink-0 ${isToday ? "bg-indigo-600 text-white" : "bg-white/5 text-gray-400"}`}>
                        {d.getDate()}
                      </div>
                      <p className={`text-sm font-black uppercase tracking-widest ${isToday ? "text-indigo-400" : "text-gray-500"}`}>{fmt}</p>
                      {isToday && <span className="px-2.5 py-0.5 bg-indigo-600/20 text-indigo-400 text-[9px] font-black uppercase tracking-widest rounded-full border border-indigo-500/20">Today</span>}
                      <div className="flex-1 h-px bg-white/5" />
                    </div>
                    <motion.div variants={container} initial="hidden" animate="show" className="flex flex-col gap-4">
                      {grouped[dateKey].map(ev => (
                        <EventCard key={ev.id} event={ev} onClick={setSelected} />
                      ))}
                    </motion.div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="hidden xl:flex flex-col gap-6 w-72 shrink-0">
          <MiniCalendar events={EVENTS} />
          <TimelineStrip events={EVENTS} />
        </div>
      </div>

      {/* Detail panel */}
      <AnimatePresence>
        {selected && (
          <>
            <motion.div key="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setSelected(null)} />
            <DetailPanel key="panel" event={selected} onClose={() => setSelected(null)} />
          </>
        )}
      </AnimatePresence>

      {/* Add Event modal */}
      <AnimatePresence>
        {showAdd && <AddEventModal key="add" onClose={() => setShowAdd(false)} />}
      </AnimatePresence>
    </div>
  );
}

export default CalendarPage;

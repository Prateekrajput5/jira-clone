import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiFileText, FiSearch, FiPlus, FiFilter, FiGrid, FiList,
  FiMoreVertical, FiDownload, FiExternalLink, FiRefreshCw, FiX,
  FiFile, FiStar, FiShare2, FiTrash2, FiEye, FiLock, FiCheck,
  FiClock, FiAlertCircle
} from "react-icons/fi";

// ── Document Data ──────────────────────────────────────────────────────────────
const DOCS = [
  {
    id: "d1", name: "Project Plan", ext: "pdf", size: "2.4 MB",
    added: "Alice Freeman", method: "Direct Upload", date: "Mar 20, 2026",
    type: "pdf", starred: true, shared: 4, status: "ready",
    tags: ["Planning", "Q1"],
    preview: "Strategic roadmap for the Website Redesign initiative covering all milestones.",
  },
  {
    id: "d2", name: "UI Design System", ext: "fig", size: "18.2 MB",
    added: null, method: "Figma API", date: "Mar 18, 2026",
    type: "figma", starred: false, shared: 7, status: "syncing",
    tags: ["Design", "Components"],
    preview: "Master Figma file for the design system, tokens, and component library.",
  },
  {
    id: "d3", name: "Sprint Report W12", ext: "xlsx", size: "1.1 MB",
    added: "Bob Smith", method: "Direct Upload", date: "Mar 22, 2026",
    type: "sheet", starred: true, shared: 2, status: "ready",
    tags: ["Reports", "Sprint"],
    preview: "Weekly sprint metrics, velocity tracking, and backlog analysis.",
  },
  {
    id: "d4", name: "Technical Spec v3", ext: "docx", size: "640 KB",
    added: "Charlie Davis", method: "Direct Upload", date: "Mar 15, 2026",
    type: "doc", starred: false, shared: 5, status: "ready",
    tags: ["Engineering", "API"],
    preview: "Backend API technical specification for v3 endpoints and authentication flows.",
  },
  {
    id: "d5", name: "Brand Guidelines", ext: "pdf", size: "8.9 MB",
    added: "Fiona Gallagher", method: "Direct Upload", date: "Mar 10, 2026",
    type: "pdf", starred: true, shared: 12, status: "outdated",
    tags: ["Branding", "Marketing"],
    preview: "Official brand identity guide, color palette, typography, and usage rules.",
  },
  {
    id: "d6", name: "Architecture Diagram", ext: "fig", size: "4.3 MB",
    added: null, method: "Figma API", date: "Mar 24, 2026",
    type: "figma", starred: false, shared: 3, status: "ready",
    tags: ["Engineering", "Infrastructure"],
    preview: "System architecture and microservices diagram for the internal dashboard.",
  },
  {
    id: "d7", name: "Legal NDA Template", ext: "pdf", size: "320 KB",
    added: "Alice Freeman", method: "Direct Upload", date: "Feb 28, 2026",
    type: "pdf", starred: false, shared: 1, status: "locked",
    tags: ["Legal", "Compliance"],
    preview: "Non-disclosure agreement template for external vendor onboarding.",
  },
  {
    id: "d8", name: "Q1 OKR Tracker", ext: "xlsx", size: "780 KB",
    added: "Diana Prince", method: "Google Sheets", date: "Jan 5, 2026",
    type: "sheet", starred: true, shared: 9, status: "ready",
    tags: ["OKRs", "Q1"],
    preview: "Quarterly objectives and key results tracker with progress indicators.",
  },
];

// ── File Icon config ──────────────────────────────────────────────────────────
const FILE_CONFIG = {
  pdf:   { color: "text-violet-400",  bg: "bg-violet-500/10",  border: "border-violet-500/20", label: "PDF",   dot: "#8b5cf6" },
  figma: { color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", label: "Figma", dot: "#10b981" },
  doc:   { color: "text-blue-400",    bg: "bg-blue-500/10",    border: "border-blue-500/20",    label: "DOCX",  dot: "#3b82f6" },
  sheet: { color: "text-teal-400",    bg: "bg-teal-500/10",    border: "border-teal-500/20",    label: "XLSX",  dot: "#14b8a6" },
};

const STATUS_CONFIG = {
  ready:    { label: "Ready",    class: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  syncing:  { label: "Syncing", class: "text-amber-400 bg-amber-400/10 border-amber-400/20"   },
  outdated: { label: "Outdated",class: "text-orange-400 bg-orange-400/10 border-orange-400/20" },
  locked:   { label: "Locked",  class: "text-rose-400 bg-rose-400/10 border-rose-400/20"       },
};

const TAGS = ["All", "Planning", "Design", "Engineering", "Reports", "Legal", "Branding", "OKRs"];

// ── Animation variants ────────────────────────────────────────────────────────
const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } };
const cardV     = { hidden: { opacity: 0, y: 20, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 260, damping: 24 } } };

// ── Sub-components ────────────────────────────────────────────────────────────
function FileIcon({ type, size = 32 }) {
  const cfg = FILE_CONFIG[type] || FILE_CONFIG.doc;
  return (
    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border ${cfg.bg} ${cfg.border}`}>
      <FiFile size={size} className={cfg.color} />
      <span className="sr-only">{cfg.label}</span>
    </div>
  );
}

function DocCard({ doc, onSync, onOpen, onPreview }) {
  const [syncing, setSyncing] = useState(doc.status === "syncing");
  const [synced,  setSynced]  = useState(false);
  const [menu, setMenu]       = useState(false);
  const cfg    = FILE_CONFIG[doc.type] || FILE_CONFIG.doc;
  const stsCfg = STATUS_CONFIG[doc.status];

  const handleSync = (e) => {
    e.stopPropagation();
    setSyncing(true);
    setSynced(false);
    setTimeout(() => { setSyncing(false); setSynced(true); setTimeout(() => setSynced(false), 2000); }, 2000);
  };

  return (
    <motion.div
      variants={cardV}
      onClick={() => onPreview(doc)}
      whileHover={{ scale: 1.025, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative bg-white/5 dark:bg-[#111116] border border-white/8 dark:border-white/[0.06] rounded-[28px] p-6 flex flex-col gap-4 cursor-pointer
                 shadow-[0_2px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_40px_rgba(99,102,241,0.15)]
                 hover:border-indigo-500/30 backdrop-blur-xl transition-all duration-300 overflow-hidden"
    >
      {/* Ambient glow */}
      <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none`}
           style={{ background: cfg.dot }} />

      {/* Top row */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <FileIcon type={doc.type} />
          <div className="flex flex-col">
            <span className={`text-[10px] font-black uppercase tracking-[.18em] mb-0.5 px-2 py-0.5 rounded-md border ${stsCfg.class}`}>{stsCfg.label}</span>
            <span className={`text-[9px] font-black uppercase tracking-[.18em] mt-1 ${cfg.color}`}>{cfg.label}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {doc.starred && <FiStar size={14} className="text-amber-400 fill-amber-400" />}
          <div className="relative">
            <button
              onClick={e => { e.stopPropagation(); setMenu(m => !m); }}
              className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all"
            >
              <FiMoreVertical size={16} />
            </button>
            <AnimatePresence>
              {menu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -4 }}
                  onClick={e => e.stopPropagation()}
                  className="absolute right-0 top-10 z-50 w-44 bg-[#16161D] border border-white/10 rounded-2xl shadow-2xl py-1.5 overflow-hidden"
                >
                  {[
                    { icon: FiDownload,  label: "Download"   },
                    { icon: FiShare2,    label: "Share"      },
                    { icon: FiEye,       label: "Preview"    },
                    { icon: FiTrash2,    label: "Delete", red: true },
                  ].map(({ icon: Icon, label, red }) => (
                    <button key={label}
                      onClick={() => setMenu(false)}
                      className={`w-full text-left px-4 py-2.5 text-xs font-bold flex items-center gap-3 transition-colors
                        ${red ? "text-rose-400 hover:bg-rose-500/10" : "text-gray-300 hover:bg-white/5"}`}
                    >
                      <Icon size={14} /> {label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* File info */}
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-black text-white leading-tight tracking-tight">
          {doc.name}<span className="text-gray-500 font-medium">.{doc.ext}</span>
        </h3>
        <p className="text-[11px] text-gray-500 font-semibold">
          {doc.added ? `Added by ${doc.added}` : `Shared via ${doc.method}`}
          <span className="mx-2 opacity-40">•</span>
          <span>{doc.size}</span>
          <span className="mx-2 opacity-40">•</span>
          <span>{doc.date}</span>
        </p>
        <p className="text-[12px] text-gray-400 leading-relaxed mt-1 line-clamp-2">{doc.preview}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {doc.tags.map(tag => (
          <span key={tag} className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg bg-white/5 text-gray-400 border border-white/5">
            {tag}
          </span>
        ))}
      </div>

      {/* Shared indicator */}
      <div className="flex items-center gap-2">
        <div className="flex -space-x-2">
          {Array.from({ length: Math.min(doc.shared, 4) }).map((_, i) => (
            <div key={i} className="w-5 h-5 rounded-full border-2 border-[#111116]"
                 style={{ background: `hsl(${i * 60 + 220}, 70%, 60%)` }} />
          ))}
        </div>
        <span className="text-[10px] text-gray-500 font-bold">{doc.shared} collaborators</span>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mt-auto pt-4 border-t border-white/5">
        {/* Synchronize */}
        <button
          onClick={handleSync}
          disabled={syncing || doc.status === "locked"}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all duration-300
            ${doc.status === "locked"
              ? "bg-rose-500/10 text-rose-400 border border-rose-500/20 cursor-not-allowed"
              : synced
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/20"
                : "bg-indigo-600/80 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-95"
            }`}
        >
          {doc.status === "locked" ? (
            <><FiLock size={12} /> Locked</>
          ) : syncing ? (
            <><FiRefreshCw size={12} className="animate-spin" /> Syncing…</>
          ) : synced ? (
            <><FiCheck size={12} /> Synced</>
          ) : (
            <><FiRefreshCw size={12} /> Synchronize</>
          )}
        </button>

        {/* Open */}
        <button
          onClick={e => { e.stopPropagation(); }}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider
                     bg-white/5 hover:bg-white/10 text-gray-300 border border-white/8 hover:border-white/20
                     transition-all duration-300 active:scale-95"
        >
          <FiExternalLink size={12} /> Open Asset
        </button>
      </div>
    </motion.div>
  );
}

// ── Detail Panel ──────────────────────────────────────────────────────────────
function DetailPanel({ doc, onClose }) {
  const cfg    = FILE_CONFIG[doc.type] || FILE_CONFIG.doc;
  const stsCfg = STATUS_CONFIG[doc.status];

  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed right-0 top-0 h-full w-full max-w-md bg-[#0D0D14]/95 backdrop-blur-xl border-l border-white/8 z-50 flex flex-col shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
        <div className="flex items-center gap-3">
          <FileIcon type={doc.type} />
          <div>
            <h2 className="font-black text-white text-base">{doc.name}.{doc.ext}</h2>
            <p className={`text-[10px] font-black uppercase tracking-widest ${cfg.color}`}>{cfg.label}</p>
          </div>
        </div>
        <button onClick={onClose} className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white transition-all">
          <FiX size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-6 custom-scrollbar">
        {/* Mock preview */}
        <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/8 flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 opacity-40">
            <FiFile size={48} className={cfg.color} />
            <span className="text-xs text-gray-500 font-bold uppercase tracking-widest">Preview not available</span>
          </div>
        </div>

        {/* Metadata rows */}
        <div className="flex flex-col gap-3">
          {[
            { icon: FiClock,       label: "Last Modified", value: doc.date       },
            { icon: FiFile,        label: "File Size",     value: doc.size       },
            { icon: FiShare2,      label: "Collaborators", value: `${doc.shared} members` },
            { icon: FiAlertCircle, label: "Status",        value: stsCfg.label   },
            { icon: doc.added ? FiFileText : FiExternalLink, label: "Source", value: doc.added ? `Uploaded by ${doc.added}` : `Synced via ${doc.method}` },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3 text-gray-400">
                <Icon size={14} />
                <span className="text-[11px] font-bold uppercase tracking-widest">{label}</span>
              </div>
              <span className="text-[12px] font-black text-white">{value}</span>
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="bg-white/[0.03] border border-white/5 rounded-2xl p-5">
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Description</p>
          <p className="text-sm text-gray-300 leading-relaxed">{doc.preview}</p>
        </div>

        {/* Tags */}
        <div>
          <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3">Tags</p>
          <div className="flex flex-wrap gap-2">
            {doc.tags.map(tag => (
              <span key={tag} className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-xl border ${cfg.bg} ${cfg.color} ${cfg.border}`}>{tag}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer actions */}
      <div className="px-6 py-5 border-t border-white/8 flex gap-3">
        <button className="flex-1 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 transition-all active:scale-95">
          <FiDownload size={14} /> Download
        </button>
        <button className="flex-1 py-3 rounded-2xl bg-white/8 hover:bg-white/15 text-gray-300 border border-white/8 text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all active:scale-95">
          <FiShare2 size={14} /> Share
        </button>
      </div>
    </motion.div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export function DocumentsPage() {
  const [search, setSearch]         = useState("");
  const [activeTag, setActiveTag]   = useState("All");
  const [viewMode, setViewMode]     = useState("grid");
  const [previewDoc, setPreviewDoc] = useState(null);

  const filtered = DOCS.filter(d => {
    const matchTag    = activeTag === "All" || d.tags.includes(activeTag);
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase());
    return matchTag && matchSearch;
  });

  return (
    <div className="w-full flex flex-col pt-4 pb-20">

      {/* ── Header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-gray-900 dark:text-white mb-2">Documents</h1>
          <p className="text-sm text-gray-400 font-medium">Shared assets, technical specifications, and legal audits</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-black rounded-2xl shadow-lg shadow-indigo-600/20 transition-all active:scale-95 self-start md:self-auto">
          <FiPlus size={16} /> New Document
        </button>
      </div>

      {/* ── Controls Bar ── */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        {/* Search */}
        <div className="relative flex-1">
          <FiSearch size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search documents…"
            className="w-full bg-white/5 dark:bg-[#111116] border border-gray-200 dark:border-white/8 rounded-2xl pl-10 pr-4 py-3 text-sm text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all"
          />
        </div>
        {/* Filter + view */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-3 bg-white/5 dark:bg-[#111116] border border-gray-200 dark:border-white/8 rounded-2xl text-sm font-bold text-gray-500 hover:text-white transition-all">
            <FiFilter size={15} /> Filter
          </button>
          <div className="flex bg-white/5 dark:bg-[#111116] border border-gray-200 dark:border-white/8 rounded-2xl p-1 gap-1">
            {[{ icon: FiGrid, id: "grid" }, { icon: FiList, id: "list" }].map(({ icon: Icon, id }) => (
              <button key={id} onClick={() => setViewMode(id)}
                className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${viewMode === id ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" : "text-gray-500 hover:text-white"}`}>
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Tag chips ── */}
      <div className="flex gap-2 flex-wrap mb-8">
        {TAGS.map(tag => (
          <button key={tag} onClick={() => setActiveTag(tag)}
            className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-wider transition-all duration-200 border
              ${activeTag === tag
                ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20"
                : "bg-white/5 dark:bg-[#111116] text-gray-500 border-white/8 hover:text-white hover:border-white/20"
              }`}
          >
            {tag}
          </button>
        ))}
        <span className="ml-auto text-[11px] font-bold text-gray-500 flex items-center gap-1">
          <FiFile size={12} />{filtered.length} files
        </span>
      </div>

      {/* ── Document Grid ── */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-32 gap-4">
            <FiSearch size={40} className="text-gray-700" />
            <p className="text-gray-500 font-bold">No documents match "{search}"</p>
          </motion.div>
        ) : (
          <motion.div key="grid" variants={container} initial="hidden" animate="show"
            className={viewMode === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "flex flex-col gap-4"
            }
          >
            {filtered.map(doc => (
              <DocCard key={doc.id} doc={doc} onPreview={setPreviewDoc} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Detail Panel ── */}
      <AnimatePresence>
        {previewDoc && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
              onClick={() => setPreviewDoc(null)}
            />
            <DetailPanel key="panel" doc={previewDoc} onClose={() => setPreviewDoc(null)} />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DocumentsPage;

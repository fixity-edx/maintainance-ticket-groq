import React from "react";
import { BadgeCheck, Clock, Trash2, Wrench, Sparkles } from "lucide-react";

function Pill({ children, variant="default" }){
  const styles = {
    default: "bg-white/10 text-slate-100 border border-white/10",
    open: "bg-amber-500/15 text-amber-200 border border-amber-500/30",
    closed: "bg-emerald-500/15 text-emerald-200 border border-emerald-500/30",
    high: "bg-rose-500/15 text-rose-200 border border-rose-500/30",
    medium: "bg-indigo-500/15 text-indigo-200 border border-indigo-500/30",
    low: "bg-slate-400/15 text-slate-200 border border-slate-400/30",
  };
  return <span className={"px-2 py-1 rounded-full text-xs "+styles[variant]}>{children}</span>
}

export default function TicketCard({ item, isTech=false, onClose, onDelete }){
  const status = item.status;
  const priority = item.aiPriority || item.priority || "medium";
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-glass p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-bold">{item.title}</div>
          <div className="text-xs text-slate-400 mt-1">
            Type: {item.type} • {new Date(item.createdAt).toLocaleString()} • By {item.createdBy?.name || "User"}
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {status === "open" ? (
            <Pill variant="open"><span className="inline-flex items-center gap-1"><Clock size={14}/> Open</span></Pill>
          ) : (
            <Pill variant="closed"><span className="inline-flex items-center gap-1"><BadgeCheck size={14}/> Closed</span></Pill>
          )}
          <Pill variant={priority}>{priority.toUpperCase()}</Pill>
        </div>
      </div>

      <div className="mt-4 text-sm text-slate-200 whitespace-pre-wrap">{item.description}</div>

      {item.aiSolutions?.length ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
          <div className="text-xs text-slate-400 inline-flex items-center gap-1"><Sparkles size={14}/> AI Suggested Solutions</div>
          <ul className="text-sm mt-2 space-y-1 list-disc pl-5 text-slate-200">
            {item.aiSolutions.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      ) : null}

      {item.techNotes ? (
        <div className="mt-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
          <div className="text-xs text-slate-400 inline-flex items-center gap-1"><Wrench size={14}/> Technician Notes</div>
          <div className="text-sm mt-1 text-slate-200 whitespace-pre-wrap">{item.techNotes}</div>
        </div>
      ) : null}

      {isTech ? (
        <div className="mt-4 flex flex-wrap gap-2 justify-end">
          {status !== "closed" ? (
            <button onClick={() => onClose?.(item)} className="px-4 py-2 rounded-2xl bg-indigo-500 hover:bg-indigo-400 font-semibold inline-flex items-center gap-2">
              <BadgeCheck size={16}/> Close
            </button>
          ) : null}
          <button onClick={() => onDelete?.(item)} className="px-4 py-2 rounded-2xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 font-semibold text-rose-100 inline-flex items-center gap-2">
            <Trash2 size={16}/> Delete
          </button>
        </div>
      ) : null}
    </div>
  );
}

// Original, illustrative UI mockups for the case-study concept cards below.
// These are hand-built graphics (not real product screenshots) so the site
// never implies affiliation with, or client work for, any specific
// third-party tool or vendor — see PROJECT_PLACEHOLDERS in constants.ts.
import { Zap, Bot, GitBranch, Send, Phone, Calendar, Check } from "lucide-react";

function AppChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-(--color-hairline) bg-(--color-surface) px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-(--color-hairline-strong)" />
      <span className="h-2 w-2 rounded-full bg-(--color-hairline-strong)" />
      <span className="h-2 w-2 rounded-full bg-(--color-hairline-strong)" />
      <span className="ml-2 truncate text-[10px] font-medium text-(--color-mist-dim)">{label}</span>
    </div>
  );
}

const NODES = [
  { icon: Zap, label: "Trigger", x: 8, y: 22 },
  { icon: Bot, label: "AI Agent", x: 34, y: 55 },
  { icon: GitBranch, label: "Condition", x: 62, y: 22 },
  { icon: Send, label: "Action", x: 88, y: 55 },
];

export function WorkflowMockup() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-(--color-surface)">
      <AppChrome label="workflow — AI Automation Canvas" />
      <div className="relative flex-1 bg-(--color-ink-soft)">
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(20,18,14,0.14) 1px, transparent 1px)",
            backgroundSize: "16px 16px",
          }}
        />
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
          <line x1="14%" y1="30%" x2="36%" y2="58%" stroke="#ea580c" strokeWidth="2" strokeOpacity="0.4" />
          <line x1="40%" y1="58%" x2="64%" y2="30%" stroke="#ea580c" strokeWidth="2" strokeOpacity="0.4" />
          <line x1="70%" y1="30%" x2="88%" y2="58%" stroke="#ea580c" strokeWidth="2" strokeOpacity="0.4" />
        </svg>
        {NODES.map(({ icon: Icon, label, x, y }) => (
          <div
            key={label}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-(--color-hairline-strong) bg-(--color-surface) text-(--color-mocha) shadow-sm">
              <Icon size={16} strokeWidth={1.8} />
            </div>
            <span className="rounded bg-(--color-surface) px-1.5 py-0.5 text-[9px] font-medium text-(--color-mist)">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReceptionistMockup() {
  const bars = [6, 12, 8, 16, 10, 14, 7, 11, 9, 15, 6, 12];
  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-(--color-surface)">
      <AppChrome label="AI Receptionist — Live Call" />
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-(--color-mocha)/15 text-(--color-mocha)">
            <Phone size={15} />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-(--color-ivory)">Incoming Call</span>
            <span className="text-[10px] text-(--color-mist)">Answered by AI · 00:42</span>
          </div>
          <span className="ml-auto flex items-center gap-1 rounded-full bg-(--color-mocha)/12 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-(--color-mocha)">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-(--color-mocha)" />
            Live
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          <div className="max-w-[75%] self-start rounded-xl rounded-tl-sm bg-(--color-ink-soft) px-3 py-2 text-[10px] text-(--color-mist)">
            Hi, I'd like to book an appointment for next week.
          </div>
          <div className="max-w-[75%] self-end rounded-xl rounded-tr-sm bg-(--color-mocha)/12 px-3 py-2 text-[10px] text-(--color-ivory)">
            Of course — I have Tuesday at 2 PM or Thursday at 10 AM open.
          </div>
          <div className="max-w-[75%] self-start rounded-xl rounded-tl-sm bg-(--color-ink-soft) px-3 py-2 text-[10px] text-(--color-mist)">
            Thursday works great.
          </div>
        </div>

        <div className="flex items-end gap-0.5">
          {bars.map((h, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-(--color-mocha)/40"
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SchedulingMockup() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const slots = [
    { time: "9:00 AM", name: "Client Call", booked: false },
    { time: "10:30 AM", name: "AI-booked · Consultation", booked: true },
    { time: "1:00 PM", name: "Team Sync", booked: false },
  ];

  return (
    <div className="flex h-full w-full flex-col overflow-hidden bg-(--color-surface)">
      <AppChrome label="AI Receptionist — Scheduling" />
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="flex items-center gap-2 text-(--color-mist)">
          <Calendar size={13} />
          <span className="text-[10px] font-medium">This Week</span>
        </div>

        <div className="flex justify-between">
          {days.map((d, i) => (
            <div
              key={i}
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-semibold ${
                i === 3
                  ? "bg-(--color-mocha) text-white"
                  : "text-(--color-mist)"
              }`}
            >
              {d}
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2">
          {slots.map((slot) => (
            <div
              key={slot.time}
              className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                slot.booked
                  ? "border-(--color-mocha)/30 bg-(--color-mocha)/8"
                  : "border-(--color-hairline)"
              }`}
            >
              <div className="flex flex-col">
                <span className="text-[10px] font-semibold text-(--color-ivory)">{slot.time}</span>
                <span className="text-[9px] text-(--color-mist)">{slot.name}</span>
              </div>
              {slot.booked && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-(--color-mocha) text-white">
                  <Check size={11} strokeWidth={2.5} />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

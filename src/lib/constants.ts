// Central place for brand + contact details. Update here and it propagates everywhere.
export const BRAND_NAME = "ALI AI Solutions";
export const CONSULTANT_NAME = "Ali";
export const TITLE = "AI Consultant & AI Solutions Specialist";

export const CONTACT_PHONE_DISPLAY = "+92 304 4802911";
export const CONTACT_PHONE_TEL = "+923044802911";
export const CONTACT_EMAIL = "alijoyiaofficial.pk@gmail.com";
export const WHATSAPP_URL = "https://wa.me/923044802911";

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
] as const;

export const TRUST_INDICATORS = [
  "AI Strategy",
  "Intelligent Automation",
  "Custom AI Solutions",
  "Workflow Optimization",
  "AI Integration",
  "Business Process Transformation",
] as const;

export type Service = {
  tag: string;
  title: string;
  description: string;
};

export const SERVICES: Service[] = [
  {
    tag: "01",
    title: "AI Consulting",
    description:
      "AI strategy, opportunity identification and practical implementation planning grounded in how your business actually operates.",
  },
  {
    tag: "02",
    title: "AI Automation",
    description:
      "Automating repetitive business workflows using AI and modern automation systems so your team can focus on higher-value work.",
  },
  {
    tag: "03",
    title: "Custom AI Solutions",
    description:
      "Designing AI-powered solutions around specific business requirements instead of forcing off-the-shelf tools to fit.",
  },
  {
    tag: "04",
    title: "AI Agents",
    description:
      "Building intelligent AI agents capable of handling structured business tasks, decisions and multi-step workflows.",
  },
  {
    tag: "05",
    title: "Workflow Automation",
    description:
      "Connecting tools, systems and processes so information moves automatically and manual handoffs disappear.",
  },
  {
    tag: "06",
    title: "AI Integration",
    description:
      "Integrating AI into existing business software, workflows and operations without disrupting what already works.",
  },
  {
    tag: "07",
    title: "Business Process Optimization",
    description:
      "Finding inefficient processes and redesigning them using intelligent, measurable technology.",
  },
  {
    tag: "08",
    title: "AI Strategy",
    description:
      "Helping businesses determine where AI can provide real value — and just as importantly, where it should not be used.",
  },
];

export const SOLUTION_STEPS = [
  { tag: "01", title: "Understand", description: "Learn how the business and its people actually work today." },
  { tag: "02", title: "Identify", description: "Pinpoint the specific problem worth solving with AI." },
  { tag: "03", title: "Design", description: "Architect a solution scoped to that problem, not a generic tool." },
  { tag: "04", title: "Integrate", description: "Fit the solution into existing workflows and systems." },
  { tag: "05", title: "Measure", description: "Track real outcomes against the original business goal." },
  { tag: "06", title: "Improve", description: "Refine the system continuously as needs evolve." },
] as const;

export const PROCESS_STEPS = [
  {
    tag: "01",
    title: "Discover",
    description: "Understand the business, the workflow and the real challenges behind the request.",
  },
  {
    tag: "02",
    title: "Strategize",
    description: "Identify where AI can create measurable value — and where simpler fixes make more sense.",
  },
  {
    tag: "03",
    title: "Design",
    description: "Architect the right AI solution, scoped around the specific problem being solved.",
  },
  {
    tag: "04",
    title: "Build",
    description: "Develop and integrate the solution into existing tools and workflows.",
  },
  {
    tag: "05",
    title: "Optimize",
    description: "Monitor real usage, improve performance and scale what works.",
  },
] as const;

export type ProjectPlaceholder = {
  title: string;
  category: string;
  description: string;
  mockup: "workflow" | "receptionist" | "scheduling";
};

export const PROJECT_PLACEHOLDERS: ProjectPlaceholder[] = [
  {
    title: "n8n AI Workflow Automation",
    category: "Automation Concept",
    description: "A node-based automation flow connecting triggers, an AI agent step and downstream actions — the kind of workflow built in tools like n8n.",
    mockup: "workflow",
  },
  {
    title: "AI Receptionist",
    category: "AI Agents Concept",
    description: "An AI agent answering inbound calls, holding a natural conversation and handling requests without a human on the line.",
    mockup: "receptionist",
  },
  {
    title: "AI Receptionist — Scheduling Automation",
    category: "Intelligent Automation Concept",
    description: "The same AI receptionist checking availability and booking appointments directly onto the calendar in real time.",
    mockup: "scheduling",
  },
];

export const WHY_ALI_POINTS = [
  {
    title: "Business-first approach",
    description: "Every recommendation starts with the business problem, not the latest AI trend.",
  },
  {
    title: "Practical implementation",
    description: "Solutions are built to run in production, not to look good in a demo.",
  },
  {
    title: "Custom solutions",
    description: "Systems are designed around your workflow, not the other way around.",
  },
  {
    title: "Automation-focused",
    description: "Priority is placed on removing repetitive, low-value work wherever it exists.",
  },
  {
    title: "Scalable architecture",
    description: "Solutions are built to handle more volume and complexity as the business grows.",
  },
  {
    title: "Clear communication",
    description: "No unnecessary jargon — just a clear view of what's being built and why.",
  },
  {
    title: "Long-term optimization",
    description: "Engagement doesn't end at launch — systems are monitored and improved over time.",
  },
] as const;

export const INQUIRY_REASONS = [
  "AI Consulting",
  "AI Automation",
  "AI Agents",
  "Custom AI Solution",
  "Workflow Automation",
  "AI Integration",
  "AI Strategy",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Not sure yet",
  "Under $1,000",
  "$1,000 – $5,000",
  "$5,000 – $10,000",
  "$10,000+",
] as const;

export const CONTACT_METHODS = ["Email", "Phone", "WhatsApp"] as const;

// Cloudflare Worker endpoint that relays inquiry submissions to Resend.
// Configured at build time via VITE_CONTACT_API_URL (see .env.example / README).
export const CONTACT_API_URL = import.meta.env.VITE_CONTACT_API_URL as string | undefined;

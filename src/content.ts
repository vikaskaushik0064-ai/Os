// All website copy lives here. Edit freely, no component changes needed.

export const navLinks = [
  { label: "Overview", href: "#/overview" },
  { label: "Design", href: "#/design" },
  { label: "Features", href: "#/features" },
  { label: "Privacy", href: "#/privacy" },
  { label: "Tech Specs", href: "#/specs" },
  { label: "Software", href: "#/software" },
];

export interface Feature {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  tone: "light" | "dark" | "gray";
  screen: "home" | "lock" | "settings" | "control";
}

export const features: Feature[] = [
  {
    id: "design",
    eyebrow: "Design",
    title: "Beautiful, down to every pixel.",
    body: "Blyque OS is shaped by glass, depth and light. Translucent layers blur what's behind them, motion feels physical, and every corner is drawn to the same continuous curve.",
    tone: "light",
    screen: "home",
  },
  {
    id: "lock",
    eyebrow: "Lock Screen",
    title: "Make it yours. Instantly.",
    body: "A lock screen with a clock that adapts to your wallpaper, glanceable widgets, and notifications that stay out of your way until you need them.",
    tone: "dark",
    screen: "lock",
  },
  {
    id: "settings",
    eyebrow: "Settings",
    title: "Everything in its place.",
    body: "One clean, searchable Settings app. Wi‑Fi, display, sound, battery and privacy are a tap away, with controls that respond the moment you touch them.",
    tone: "gray",
    screen: "settings",
  },
];

export interface BentoItem {
  title: string;
  body: string;
  size: "wide" | "tall" | "regular";
  tone: "light" | "dark" | "blue";
  icon: "bolt" | "lock" | "sparkles" | "cpu" | "wave" | "layers";
}

export const bento: BentoItem[] = [
  {
    title: "Fluid by design.",
    body: "A scheduler tuned for touch keeps animations smooth, even when the system is busy.",
    size: "wide",
    tone: "dark",
    icon: "wave",
  },
  {
    title: "Private by default.",
    body: "Apps ask before they access anything. You decide what stays on your device.",
    size: "regular",
    tone: "light",
    icon: "lock",
  },
  {
    title: "Built from the ground up.",
    body: "Our own boot path, our own kernel work, and a launcher that feels native to the core.",
    size: "regular",
    tone: "blue",
    icon: "cpu",
  },
  {
    title: "Efficient by nature.",
    body: "A lean system that sips power, so your battery lasts longer between charges.",
    size: "wide",
    tone: "dark",
    icon: "bolt",
  },
  {
    title: "Glass everywhere.",
    body: "Every surface, from the dock to the control center, uses real depth and blur.",
    size: "regular",
    tone: "light",
    icon: "layers",
  },
  {
    title: "Intelligent touches.",
    body: "Small details that quietly make everything feel considered.",
    size: "regular",
    tone: "dark",
    icon: "sparkles",
  },
  {
    title: "Updates that just work.",
    body: "Over-the-air updates are designed to stay out of your way and keep you current.",
    size: "regular",
    tone: "light",
    icon: "wave",
  },
];

export const privacyPoints = [
  {
    title: "On-device first",
    body: "Your data is processed where it belongs: on your device.",
  },
  {
    title: "Clear permissions",
    body: "Camera, microphone, location and files each need your explicit approval.",
  },
  {
    title: "Nothing hidden",
    body: "Simple controls show you exactly what each app can access.",
  },
];

export const specs: { group: string; rows: [string, string][] }[] = [
  {
    group: "System",
    rows: [
      ["Architecture", "64-bit ARM (AArch64)"],
      ["Boot", "Custom Blyque boot sequence"],
      ["Scheduler", "Preemptive, timer-driven"],
      ["Display", "Framebuffer compositor with glass blur"],
    ],
  },
  {
    group: "Interface",
    rows: [
      ["Home screen", "App grid, dock and status bar"],
      ["Lock screen", "Adaptive clock and widgets"],
      ["Settings", "Searchable, single app"],
      ["Typography", "System sans-serif, optical sizing"],
    ],
  },
  {
    group: "Availability",
    rows: [
      ["Status", "In active development"],
      ["Targets", "QEMU today, real hardware next"],
      ["Updates", "Over the air, planned"],
    ],
  },
];

// ---------- Tech Specs page ----------
export const techStats = [
  { value: "AArch64", label: "64-bit ARM, Cortex-A53 class" },
  { value: "Pi 3B", label: "First hardware target" },
  { value: "0", label: "Linux or Android code underneath" },
  { value: "QEMU", label: "Where it runs today" },
];

// Top of the stack first.
export const stack = [
  { name: "Apps", tags: ["Messages", "Camera", "Files", "Settings", "Sandboxed"], body: "Messages, Camera, Files, Settings and the rest, each in its own sandbox. Apps talk to the system only through a small, permissioned API." },
  { name: "Blyque Shell", tags: ["Launcher", "Lock screen", "Notification centre", "Control centre"], body: "Launcher, lock screen, notification centre, control centre and Settings. The part you see and touch." },
  { name: "Compositor", tags: ["Glass blur", "Shadows", "Animation", "Frame pacing"], body: "Draws every window into the framebuffer, adds glass blur, shadows and animation, and keeps frames paced to the display." },
  { name: "System services", tags: ["Input", "Storage", "Networking", "Permissions", "Power"], body: "Input, storage, networking, notifications, permissions and power. Small services with one job each." },
  { name: "Kernel", tags: ["Scheduler", "Virtual memory", "Interrupts", "Drivers"], body: "Preemptive, timer-driven scheduler, virtual memory, interrupt handling and device drivers. Written for this OS, not borrowed." },
  { name: "Boot", tags: ["Pi firmware", "CPU setup", "Memory", "Timers"], body: "Pi firmware loads our kernel image, our boot code sets up the CPU, memory and timers, then hands over to the kernel." },
];

export const bootSteps = [
  { t: "Power on", b: "The Pi's GPU firmware starts and reads the Blyque kernel image from the SD card." },
  { t: "Blyque boot", b: "Our boot code drops to the right exception level, enables the MMU and caches, and starts the system timer." },
  { t: "Kernel init", b: "Memory manager, scheduler, interrupts and drivers come up. The framebuffer is claimed." },
  { t: "Services", b: "Input, storage and permission services start. The compositor draws the first frame." },
  { t: "Lock screen", b: "The shell loads and you see the lock screen. This is where the boot animation hands over." },
];

export const specGroups: { group: string; rows: [string, string][] }[] = [
  {
    group: "System",
    rows: [
      ["Architecture", "64-bit ARM (AArch64)"],
      ["First target", "Raspberry Pi 3 Model B, 1 GB RAM"],
      ["Boot", "Custom Blyque boot sequence"],
      ["Scheduler", "Preemptive, timer-driven"],
      ["Memory", "Virtual memory with per-app address spaces"],
    ],
  },
  {
    group: "Graphics and interface",
    rows: [
      ["Display", "Framebuffer compositor with glass blur"],
      ["Home screen", "Paged app grid, dock and status bar"],
      ["Lock screen", "Adaptive clock and widgets"],
      ["Settings", "Single searchable app"],
      ["Typography", "System sans-serif, optical sizing"],
    ],
  },
  {
    group: "Input and connectivity",
    rows: [
      ["Input", "Touch first, keyboard and mouse for development"],
      ["Storage", "SD card, simple Blyque file store"],
      ["Networking", "Wi-Fi and Bluetooth planned after bring-up"],
      ["Updates", "Over the air, signed images, planned"],
    ],
  },
  {
    group: "Privacy and security",
    rows: [
      ["Permissions", "Camera, mic, location and files ask first"],
      ["App isolation", "Separate address spaces, no shared memory by default"],
      ["Data", "On-device first, nothing leaves without consent"],
      ["Updates", "Verified before install"],
    ],
  },
];

export const roadmap: { phase: string; title: string; body: string; status: "done" | "now" | "next" }[] = [
  { phase: "Phase 1", title: "Boot and kernel", body: "Boot sequence, interrupts, timer, scheduler and framebuffer output. Running in QEMU.", status: "done" },
  { phase: "Phase 2", title: "Shell and interface", body: "Home screen, lock screen, Settings, notification centre and control centre with glass effects.", status: "now" },
  { phase: "Phase 3", title: "Apps and permissions", body: "App sandbox, a small system API, first-party apps and the permission prompts.", status: "next" },
  { phase: "Phase 4", title: "Real hardware", body: "Bring-up on Raspberry Pi 3B: display, touch, storage, then Wi-Fi.", status: "next" },
  { phase: "Phase 5", title: "Blyque OS 1 Beta", body: "First public beta image for early-access members, with feedback built in.", status: "next" },
  { phase: "Phase 6", title: "Updates and ecosystem", body: "Signed over-the-air updates, Blyque ID and Blyque Cloud.", status: "next" },
];

export const limits = [
  "Runs in QEMU today. Real hardware comes in Phase 4.",
  "Not a phone replacement yet: no cellular, no app store.",
  "Dates are not promised. The order of phases is.",
];

// ---------- App screens inside the phone (tap any icon) ----------
export const privacyPrinciples = [
  "Every app asks before it touches your camera, microphone, location or files.",
  "Your data is processed on your device first. Nothing leaves without your consent.",
  "Each app runs in its own sandbox and cannot read another app's data.",
  "No hidden tracking. One Privacy page shows what every app can access.",
];

export const appInfo: Record<string, { accent: string; note: string }> = {
  camera: { accent: "#8e8e93", note: "The camera turns on only after you allow it, and a green dot shows whenever it is in use." },
  photos: { accent: "#ff9f0a", note: "Apps see only the photos you pick, never your whole library." },
  notes: { accent: "#ffd60a", note: "Notes stay on your device. Nothing is uploaded unless you turn sync on." },
  files: { accent: "#0a84ff", note: "Each app gets its own folder. Your other files stay out of reach unless you share them." },
  cloud: { accent: "#0a84ff", note: "Blyque Cloud is opt-in, and files are encrypted before they leave your device." },
  messages: { accent: "#30d158", note: "Your messages stay on your device. Nobody reads them to show you ads." },
  settings: { accent: "#8e8e93", note: "One Privacy page lists exactly what every app can access, and you can switch any of it off." },
  recorder: { accent: "#ff375f", note: "The microphone needs your approval, and an orange dot shows whenever it is recording." },
  translate: { accent: "#30b0c7", note: "Translation is designed to run on your device, so what you type or say stays with you." },
  tips: { accent: "#ffb340", note: "Tips needs none of your data and works fully offline." },
  videos: { accent: "#ff375f", note: "Your watch history stays on your device. No profile is built about you." },
  reminders: { accent: "#ff453a", note: "Reminders stay on your device. Location reminders ask for location access first." },
  podcasts: { accent: "#af52de", note: "What you listen to stays private. Nobody tracks your plays." },
  weather: { accent: "#40c8e0", note: "Location is used only while the app is open, and you can share just an approximate area." },
  shortcuts: { accent: "#af52de", note: "A shortcut can only use what you have allowed. Sensitive actions ask again each time." },
  stocks: { accent: "#30d158", note: "Your watchlist stays on your device." },
  books: { accent: "#ff9f0a", note: "Your library and reading habits stay private." },
  calendar: { accent: "#ff375f", note: "Events stay on your device. Sharing a calendar always needs your approval." },
  compass: { accent: "#30d158", note: "Location and motion sensors are used only while Compass is open." },
  contacts: { accent: "#ff9f0a", note: "Apps must ask before reading your contacts, and you can allow just some of them." },
};

// ---------- Learn more page ----------
export const pillars = [
  { title: "Built from scratch", body: "Our own boot sequence, kernel, scheduler and compositor. No Linux or Android underneath, so every layer is ours to shape." },
  { title: "Effortless to use", body: "Glass surfaces, physical motion and one consistent design language, from the lock screen to Settings." },
  { title: "Private by default", body: "Apps ask before they access anything, and your data is processed on your device first." },
  { title: "Light and efficient", body: "A lean system with few moving parts, so it starts fast, stays smooth and sips power." },
];

export const whoFor = [
  { title: "Everyday users", body: "A phone that feels simple and calm, without clutter or hidden tracking." },
  { title: "Developers and makers", body: "A small, readable system you can understand, run on a Raspberry Pi and build for." },
  { title: "Students and learners", body: "See how an operating system really works, from first boot to the home screen." },
  { title: "Privacy-minded people", body: "Clear permissions and an on-device first approach, designed in from day one." },
];

export const faqs = [
  { q: "What is Blyque OS?", a: "Blyque OS is a mobile operating system built from the ground up: its own boot code, kernel, interface and apps. It is in active development." },
  { q: "Is it based on Android or Linux?", a: "No. It does not use Android or Linux code. That keeps the system small and lets us design every layer around privacy and smoothness." },
  { q: "Which devices will it run on?", a: "It runs in QEMU today. The first real hardware target is the Raspberry Pi 3B, with more devices considered after that." },
  { q: "When can I try it?", a: "The Blyque OS 1 beta is planned, and we are not promising a date. Join the early access list and we will email you when it is ready." },
  { q: "How does Blyque protect my privacy?", a: "Apps must ask before using your camera, microphone, location or files. Each app runs in its own sandbox, data is processed on your device first, and one Privacy page shows what every app can access." },
  { q: "How much will it cost?", a: "Pricing has not been decided. Early access members will hear about it first." },
];

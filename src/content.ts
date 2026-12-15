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
  { name: "Apps", body: "Messages, Camera, Files, Settings and the rest, each in its own sandbox. Apps talk to the system only through a small, permissioned API." },
  { name: "Blyque Shell", body: "Launcher, lock screen, notification centre, control centre and Settings. The part you see and touch." },
  { name: "Compositor", body: "Draws every window into the framebuffer, adds glass blur, shadows and animation, and keeps frames paced to the display." },
  { name: "System services", body: "Input, storage, networking, notifications, permissions and power. Small services with one job each." },
  { name: "Kernel", body: "Preemptive, timer-driven scheduler, virtual memory, interrupt handling and device drivers. Written for this OS, not borrowed." },
  { name: "Boot", body: "Pi firmware loads our kernel image, our boot code sets up the CPU, memory and timers, then hands over to the kernel." },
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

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

import type { ReactNode, SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (children: ReactNode, p: P) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...p}
  >
    {children}
  </svg>
);

export const Bolt = (p: P) => base(<path d="M13 2 4 14h7l-1 8 9-12h-7z" />, p);
export const Lock = (p: P) =>
  base(
    <>
      <rect x="5" y="11" width="14" height="10" rx="2.500" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>,
    p,
  );
export const Sparkles = (p: P) =>
  base(
    <>
      <path d="M12 3l1.800 4.800L18.500 9.500 13.800 11.300 12 16l-1.800-4.700L5.500 9.500l4.700-1.700z" />
      <path d="M19 15l.8 2.200L22 18l-2.200.8L19 21l-.8-2.200L16 18l2.200-.8z" />
    </>,
    p,
  );
export const Cpu = (p: P) =>
  base(
    <>
      <rect x="6" y="6" width="12" height="12" rx="2.500" />
      <rect x="9.500" y="9.500" width="5" height="5" rx="1" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </>,
    p,
  );
export const Wave = (p: P) => base(<path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0" />, p);
export const Layers = (p: P) =>
  base(
    <>
      <path d="M12 3 2 8.500l10 5.500 10-5.500z" />
      <path d="m2 13.500 10 5.500 10-5.500" />
    </>,
    p,
  );
export const Chevron = (p: P) => base(<path d="m9 6 6 6-6 6" />, p);
export const Wifi = (p: P) =>
  base(
    <>
      <path d="M2 9a15 15 0 0 1 20 0" />
      <path d="M5.500 12.500a10 10 0 0 1 13 0" />
      <path d="M9 16a5 5 0 0 1 6 0" />
      <circle cx="12" cy="19.500" r=".8" fill="currentColor" />
    </>,
    p,
  );
export const Moon = (p: P) => base(<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z" />, p);
export const Bluetooth = (p: P) => base(<path d="m7 7 10 10-5 4V3l5 4L7 17" />, p);
export const Sun = (p: P) =>
  base(
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
    </>,
    p,
  );
export const Phone = (p: P) =>
  base(<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />, p);
export const Camera = (p: P) =>
  base(
    <>
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13" r="3.500" />
    </>,
    p,
  );
export const Message = (p: P) => base(<path d="M21 12a8 8 0 0 1-11.500 7.200L3 21l1.800-5.500A8 8 0 1 1 21 12z" />, p);
export const Globe = (p: P) =>
  base(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>,
    p,
  );
export const Folder = (p: P) => base(<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />, p);
export const Gear = (p: P) =>
  base(
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.900 4.900l2.100 2.100M17 17l2.100 2.100M4.900 19.100 7 17M17 7l2.100-2.100" />
    </>,
    p,
  );
export const Music = (p: P) =>
  base(
    <>
      <path d="M9 18V6l11-2v12" />
      <circle cx="6.500" cy="18" r="2.500" />
      <circle cx="17.500" cy="16" r="2.500" />
    </>,
    p,
  );
export const Calendar = (p: P) =>
  base(
    <>
      <rect x="3" y="5" width="18" height="16" rx="3" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>,
    p,
  );
export const Photos = (p: P) =>
  base(
    <>
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="10" r="1.800" />
      <path d="m21 16-5-5-9 9" />
    </>,
    p,
  );
export const Clock = (p: P) =>
  base(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>,
    p,
  );
export const Notes = (p: P) =>
  base(
    <>
      <rect x="5" y="3" width="14" height="18" rx="3" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>,
    p,
  );
export const Battery = (p: P) =>
  base(
    <>
      <rect x="2" y="7" width="17" height="10" rx="3" />
      <path d="M22 11v2" />
    </>,
    p,
  );
export const Flashlight = (p: P) => base(<path d="M9 2h6v5l-1 3v12h-4V10L9 7z" />, p);

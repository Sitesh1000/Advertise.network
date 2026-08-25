import { ReactElement, SVGProps } from "react";

type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "check"
  | "chevron-down"
  | "chevron-right"
  | "search"
  | "sparkles"
  | "shield"
  | "bolt"
  | "target"
  | "megaphone"
  | "users"
  | "chart"
  | "wallet"
  | "briefcase"
  | "layers"
  | "palette"
  | "compass"
  | "handshake"
  | "star"
  | "play"
  | "code"
  | "book"
  | "help"
  | "news"
  | "menu"
  | "close"
  | "globe"
  | "lock"
  | "mail"
  | "phone"
  | "camera"
  | "mic"
  | "video"
  | "pen"
  | "file"
  | "clock"
  | "check-badge"
  | "map-pin"
  | "trending"
  | "verified"
  | "heart";

const paths: Record<IconName, ReactElement> = {
  "arrow-right": (
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "arrow-up-right": (
    <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
  ),
  check: (
    <path d="M4 12l5 5L20 6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "chevron-down": (
    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  "chevron-right": (
    <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
    </>
  ),
  sparkles: (
    <path
      d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z"
      strokeLinejoin="round"
    />
  ),
  shield: (
    <path
      d="M12 3l8 3v6c0 4.5-3.4 8.5-8 9-4.6-.5-8-4.5-8-9V6l8-3z"
      strokeLinejoin="round"
    />
  ),
  bolt: (
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" strokeLinejoin="round" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </>
  ),
  megaphone: (
    <path
      d="M3 10v4l11 5V5L3 10zm14-2v8a3 3 0 000-8zM7 15v3a2 2 0 004 0v-1"
      strokeLinejoin="round"
    />
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21a7 7 0 0114 0" strokeLinecap="round" />
      <path d="M16 4a4 4 0 010 8M22 21a7 7 0 00-5-6.7" strokeLinecap="round" />
    </>
  ),
  chart: (
    <path
      d="M4 20V10M10 20V4M16 20v-7M22 20H2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  wallet: (
    <>
      <rect x="3" y="6" width="18" height="14" rx="3" />
      <path d="M3 10h18M17 15h.01" strokeLinecap="round" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" strokeLinecap="round" />
    </>
  ),
  layers: (
    <path
      d="M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5m-18 4l9 5 9-5"
      strokeLinejoin="round"
    />
  ),
  palette: (
    <path
      d="M12 3a9 9 0 100 18c1.5 0 2-1 2-2 0-1.5-1-2-1-3 0-1 1-2 3-2h1a4 4 0 004-4 9 9 0 00-9-7zM7.5 12a1 1 0 100-2 1 1 0 000 2zm3-4a1 1 0 100-2 1 1 0 000 2zm5 0a1 1 0 100-2 1 1 0 000 2z"
      strokeLinejoin="round"
    />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2z" strokeLinejoin="round" />
    </>
  ),
  handshake: (
    <path
      d="M8 12l3-3 3 3 3-3 3 3-6 6-6-6zm-4 0l4-4M20 12l-4-4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  star: (
    <path
      d="M12 3l2.9 6 6.6.9-4.8 4.6 1.1 6.5L12 17.8 6.2 21l1.1-6.5L2.5 9.9l6.6-.9L12 3z"
      strokeLinejoin="round"
    />
  ),
  play: (
    <path d="M8 5v14l11-7L8 5z" strokeLinejoin="round" />
  ),
  code: (
    <path
      d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  book: (
    <path
      d="M4 4h9a4 4 0 014 4v13H8a4 4 0 01-4-4V4zm16 0h-2v13a3 3 0 003 3v-13a3 3 0 00-1-3z"
      strokeLinejoin="round"
    />
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path
        d="M9.5 9a2.5 2.5 0 015 0c0 2-2.5 2-2.5 4M12 17h.01"
        strokeLinecap="round"
      />
    </>
  ),
  news: (
    <>
      <rect x="3" y="5" width="14" height="14" rx="2" />
      <path d="M17 8h4v9a2 2 0 01-2 2h-2M7 9h6M7 12h6M7 15h4" strokeLinecap="round" />
    </>
  ),
  menu: (
    <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
  ),
  close: (
    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 018 0v3" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 7 9-7" strokeLinecap="round" />
    </>
  ),
  phone: (
    <path
      d="M5 4h4l2 5-2 1a12 12 0 006 6l1-2 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"
      strokeLinejoin="round"
    />
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <path d="M8 7l1.5-3h5L16 7" />
      <circle cx="12" cy="13.5" r="3.5" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="12" rx="3" />
      <path d="M5 11a7 7 0 0014 0M12 18v3" strokeLinecap="round" />
    </>
  ),
  video: (
    <path
      d="M4 6h11a2 2 0 012 2v8a2 2 0 01-2 2H4V6zm13 4l5-3v10l-5-3v-4z"
      strokeLinejoin="round"
    />
  ),
  pen: (
    <path
      d="M4 20l4-1 11-11-3-3L5 16l-1 4zm11-13l3 3"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  ),
  file: (
    <path
      d="M6 3h8l5 5v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5a2 2 0 012-2zm8 0v5h5"
      strokeLinejoin="round"
    />
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" strokeLinecap="round" />
    </>
  ),
  "check-badge": (
    <path
      d="M12 3l2 2 3-.5.5 3 2 2-2 2 .5 3-3-.5-2 2-2-2-3 .5-.5-3-2-2 2-2-.5-3 3 .5 2-2zM9 12l2 2 4-4"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
  ),
  "map-pin": (
    <>
      <path d="M12 21s7-6 7-12a7 7 0 10-14 0c0 6 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>
  ),
  trending: (
    <path
      d="M3 17l6-6 4 4 8-8M15 7h6v6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  verified: (
    <path
      d="M12 2l2.4 2.1 3.1-.5.5 3.1L20 9l-2 2.4.5 3.1-3.1.5L12 17l-2.4-2-3.1-.5.5-3.1L5 9l2-1.9-.5-3.1 3.1.5L12 2zm-3 8l2 2 4-4"
      strokeLinejoin="round"
    />
  ),
  heart: (
    <path
      d="M12 20s-7-4.5-9.5-9A5 5 0 0112 6a5 5 0 019.5 5C19 15.5 12 20 12 20z"
      strokeLinejoin="round"
    />
  ),
};

export function Icon({
  name,
  className,
  ...props
}: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

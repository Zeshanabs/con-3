// Inline line icons (stroke = currentColor). Add a new icon by adding a key to PATHS.
const PATHS = {
  building: <><path d="M4 21V5l8-3v19" /><path d="M12 8h8v13" /><path d="M2 21h20" /><path d="M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2" /></>,
  road: <><path d="M6 21 9 3" /><path d="M18 21 15 3" /><path d="M12 4v3M12 10.5v3M12 17v3" /></>,
  water: <><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z" /><path d="M9 14.5a3 3 0 0 0 3 3" /></>,
  house: <><path d="M3 11 12 4l9 7" /><path d="M5 9.5V20h14V9.5" /><path d="M10 20v-6h4v6" /></>,
  excavator: <><path d="M2 18h11" /><rect x="3" y="12" width="8" height="4" /><path d="M5 12V8h4l2 4" /><path d="M11 10 16 5l4 3-3 4" /><path d="M17 12l-2 3h4" /><circle cx="4.5" cy="19.5" r="1.3" /><circle cx="9.5" cy="19.5" r="1.3" /></>,
  mixer: <><path d="M2 17h12V9H8L5 12H2v5Z" /><path d="M14 8l7 2-1 7-6-1" /><circle cx="5" cy="18.5" r="1.6" /><circle cx="17" cy="18.5" r="1.6" /></>,
  roller: <><circle cx="6" cy="16" r="4" /><path d="M10 16h6" /><rect x="12" y="7" width="7" height="6" /><circle cx="18" cy="17" r="2.5" /><path d="M14 7V4h3" /></>,
  dumper: <><path d="M2 15V9h4l2 3h2" /><path d="M10 15V7l11 2-1 6H2" /><circle cx="6" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  truck: <><path d="M2 6h11v10H2z" /><path d="M13 9h4l4 4v3h-8" /><circle cx="6" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  shield: <><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Z" /><path d="m8.5 12 2.5 2.5 4.5-5" /></>,
  hardhat: <><path d="M3 17h18" /><path d="M4 17a8 8 0 0 1 16 0" /><path d="M10 9V5h4v4" /></>,
  doc: <><path d="M6 2h8l4 4v16H6z" /><path d="M14 2v4h4" /><path d="M9 12h6M9 16h6" /></>,
  download: <><path d="M12 3v12" /><path d="m7 10 5 5 5-5" /><path d="M4 20h16" /></>,
  arrow: <><path d="M4 12h15" /><path d="m13 6 6 6-6 6" /></>,
  arrowUpRight: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />,
  mail: <><rect x="3" y="5" width="18" height="14" /><path d="m3 6 9 7 9-7" /></>,
  pin: <><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z" /><circle cx="12" cy="10" r="2.5" /></>,
  check: <path d="m5 12 4.5 4.5L19 7" />,
  close: <><path d="M6 6l12 12M18 6 6 18" /></>,
  menu: <><path d="M3 7h18M3 12h18M3 17h12" /></>,
  chevron: <path d="m6 9 6 6 6-6" />,
  printer: <><path d="M6 9V3h12v6" /><rect x="3" y="9" width="18" height="8" /><path d="M7 14h10v7H7z" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  briefcase: <><rect x="3" y="7" width="18" height="13" /><path d="M9 7V4h6v3M3 13h18" /></>,
  leaf: <><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" /><path d="M5 19 13 11" /></>,
  award: <><circle cx="12" cy="9" r="6" /><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8" /></>,
  users: <><circle cx="9" cy="8" r="3.5" /><path d="M2 21a7 7 0 0 1 14 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M22 21a7 7 0 0 0-4-6.3" /></>,
  eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>,
  target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
  gem: <><path d="M6 3h12l4 6-10 12L2 9l4-6Z" /><path d="M2 9h20M12 21 8 9l4-6 4 6-4 12" /></>,
  bed: <><path d="M3 18V7M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6" /><circle cx="7" cy="11" r="1.5" /></>,
  bath: <><path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3Z" /><path d="M6 12V5a2 2 0 0 1 4 0" /></>,
  area: <><path d="M3 3h18v18H3z" /><path d="M3 9h6V3M15 21v-6h6" /></>,
  whatsapp: <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Zm-3.2 5c.3 0 .5 0 .7.5l.9 2c.1.3 0 .5-.1.7l-.6.7c-.1.2-.2.3 0 .6a7 7 0 0 0 3.4 3c.3.1.4 0 .6-.1l.8-.9c.2-.2.4-.2.6-.1l2 1c.3.1.4.3.4.5 0 1-.8 2-2 2.1-1 .1-2.6-.3-4.7-2-1.6-1.4-2.7-3.2-3-4.2-.3-1.2.2-2.3.9-2.9.2-.2.4-.3.5-.3h.2Z" />,
};

export default function Icon({ name, className = 'h-6 w-6', strokeWidth = 1.5, title }) {
  const fillIcon = name === 'whatsapp';
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={fillIcon ? 'currentColor' : 'none'}
      stroke={fillIcon ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={title ? undefined : 'true'}
      role={title ? 'img' : undefined}
    >
      {title && <title>{title}</title>}
      {PATHS[name] || null}
    </svg>
  );
}

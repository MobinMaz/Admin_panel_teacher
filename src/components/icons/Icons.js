const defaultIconClass = 'h-5 w-5';

export function HomeIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1v-8.5Z" />
    </svg>
  );
}

export function GridIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.2" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.2" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.2" />
    </svg>
  );
}

export function BookIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21V5.5Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 5.5A2.5 2.5 0 0 1 7.5 8H19" />
    </svg>
  );
}

export function CalendarIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 3v3M16 3v3M3.5 9.5h17" />
    </svg>
  );
}

export function SettingsIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="m12 8.5 1.2-2.9 2.5 1 .8 3.2 3 .7v2.8l-3 .7-.8 3.2-2.5 1-1.2-2.9-1.2 2.9-2.5-1-.8-3.2-3-.7v-2.8l3-.7.8-3.2 2.5-1L12 8.5Z" />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  );
}

export function UsersIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <circle cx="8" cy="9" r="3" />
      <circle cx="16" cy="8" r="2.5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 18.5a4.5 4.5 0 0 1 9 0v1H3.5v-1ZM13.5 19.5v-1a3.5 3.5 0 0 1 6.2-2.1" />
    </svg>
  );
}

export function TrendUpIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4 15 6-6 4 4 6-6" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7h4v4" />
    </svg>
  );
}

export function ArrowUpIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4 12 6-6 6 6" />
    </svg>
  );
}

export function ArrowDownIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className={className} stroke="currentColor" strokeWidth="2">
      <path strokeLinecap="round" strokeLinejoin="round" d="m4 8 6 6 6-6" />
    </svg>
  );
}

export function BellIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17H9c-1.7 0-3-1.3-3-3v-2.2a6 6 0 1 1 12 0V14c0 1.7-1.3 3-3 3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20a2 2 0 0 0 4 0" />
    </svg>
  );
}

export function SearchIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <circle cx="11" cy="11" r="7" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m20 20-3.5-3.5" />
    </svg>
  );
}

export function MenuIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = defaultIconClass }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} stroke="currentColor" strokeWidth="1.8">
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export const NavIcons = {
  home: HomeIcon,
  grid: GridIcon,
  book: BookIcon,
  calendar: CalendarIcon,
  settings: SettingsIcon,
};

export const MetricIcons = {
  users: UsersIcon,
  trend: TrendUpIcon,
  book: BookIcon,
  calendar: CalendarIcon,
};

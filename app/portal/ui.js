// Shared look of the portal after sign in. Same colours as the sign in page.

export const ur = { fontFamily: "'Jameel Noori Nastaleeq', 'Noto Nastaliq Urdu', serif" };
export const card = "rounded-2xl border border-[#d3deec] bg-white";
export const primaryButton = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#0b4fb3] px-5 py-3 text-base font-bold text-white transition hover:bg-[#093f90] disabled:cursor-not-allowed disabled:bg-[#dbe3ee] disabled:text-[#51617a]";
export const quietButton = "inline-flex items-center justify-center gap-2 rounded-xl border border-[#b8c6da] bg-white px-4 py-2.5 text-sm font-bold text-[#0b2c5f] transition hover:border-[#0b4fb3] hover:bg-[#eef4fc] disabled:cursor-not-allowed disabled:opacity-50";

const PATHS = {
  home: "M4 11.5 12 4l8 7.5M6 10v9.5h12V10M10 19.5v-5h4v5",
  play: "M4 5.5h16v13H4zM10.2 9.2v5.6l4.8-2.8z",
  chat: "M4 5h16v11H10l-4.5 3.5V16H4zM8 9h8M8 12h5",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5",
  users: "M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 19.5c.6-3.2 3.1-5 6.5-5s5.9 1.8 6.5 5M15.5 4.8a3.5 3.5 0 0 1 0 6.4M17.5 14.9c2.2.6 3.6 2.2 4 4.6",
  megaphone: "M4 10v4h3l8 4.5v-13L7 10zM18 9.5c1.2 1.4 1.2 3.6 0 5M7.5 14l1.2 5h2.3l-1-3.7",
  bolt: "M13 3 5.5 13.5H11L10 21l8.5-11H13z",
  target: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
  ticket: "M4 7h16v3.5a1.7 1.7 0 0 0 0 3.3V17H4v-3.2a1.7 1.7 0 0 0 0-3.3zM14 7.5v9",
  spark: "M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9zM18.5 16v4M16.5 18h4",
  shield: "M12 3.5 5 6v5.5c0 4.2 2.9 7.3 7 9 4.1-1.7 7-4.8 7-9V6zM9 12l2.2 2.2L15.3 10",
  book: "M5 4.5h11a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2zM5 17.5a2 2 0 0 1 2-2h11M9 8.5h5",
  card: "M3.5 6h17v12h-17zM8.5 12.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zM5.8 15.5c.4-1.3 1.4-2 2.7-2s2.3.7 2.7 2M14 10h4M14 13.5h4",
  award: "M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM9 13.3 7.5 20.5l4.5-2.3 4.5 2.3-1.5-7.2",
  check: "M5 12.5 10 17.5 19.5 7",
  back: "M14.5 5.5 8 12l6.5 6.5",
  next: "M9.5 5.5 16 12l-6.5 6.5",
};

export function Icon({ name, className = "h-6 w-6" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function Avatar({ person, className = "h-12 w-12 text-lg" }) {
  const photo = person?.photoURL || person?.photoDataURL;
  if (photo) return <img src={photo} alt="" className={`shrink-0 rounded-full object-cover ${className}`} />;
  return (
    <span aria-hidden="true" className={`flex shrink-0 items-center justify-center rounded-full bg-[#dfeafa] font-bold text-[#0b2c5f] ${className}`}>
      {(person?.name || "S").trim().charAt(0).toUpperCase()}
    </span>
  );
}

export function ProgressBar({ percent, label, className = "bg-[#0b4fb3]", track = "bg-[#e3ebf6]" }) {
  return (
    <div className={`h-2.5 overflow-hidden rounded-full ${track}`} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
      <div className={`h-full rounded-full transition-[width] duration-500 ${className}`} style={{ width: `${percent}%` }} />
    </div>
  );
}

/** wa.me needs the country code: 0300 1234567 becomes 923001234567 */
export const whatsAppLink = (phone) => {
  const digits = String(phone || "").replace(/\D/g, "").replace(/^00/, "");
  if (digits.length < 10) return "";
  return `https://wa.me/${digits.startsWith("0") ? `92${digits.slice(1)}` : digits.length === 10 && digits.startsWith("3") ? `92${digits}` : digits}`;
};

export const shortDate = (value) => (value ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "");
export const shortTitle = (title) => (title || "").replace(/^Lecture \d+:\s*/, "");

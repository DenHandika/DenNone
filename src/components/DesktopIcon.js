const icons = {
  projects: (
    <>
      <path d="M4 18h14l4 5h22v17a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" fill="#f2bd68" />
      <path d="M4 27h40v13a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z" fill="#ffda96" />
    </>
  ),
  about: (
    <>
      <circle cx="24" cy="15" r="9" fill="#e2a7ba" />
      <path d="M6 42v-4a18 18 0 0 1 36 0v4Z" fill="#e2a7ba" />
    </>
  ),
  contact: (
    <>
      <rect x="4" y="10" width="40" height="29" rx="5" fill="#e4d8f4" />
      <path d="m6 13 18 14 18-14" fill="none" />
    </>
  ),
};

export default function DesktopIcon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="size-9 sm:size-12"
      stroke="#344b45"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {icons[name]}
    </svg>
  );
}
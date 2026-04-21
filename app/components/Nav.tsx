const navLinks = [
  { href: "#about", label: "About" },
  { href: "#research", label: "Research" },
  { href: "#interests", label: "Interests" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-slate-50/90 backdrop-blur-sm border-b border-slate-200"
      aria-label="Primary navigation"
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a
          href="#"
          className="font-serif text-base font-semibold tracking-tight text-slate-900 hover:text-navy transition-colors duration-200"
          aria-label="Zuitu — back to top"
        >
          Zuitu
        </a>
        <ul className="flex gap-5 sm:gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs sm:text-sm text-slate-500 hover:text-navy transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

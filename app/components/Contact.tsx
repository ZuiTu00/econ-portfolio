interface ContactLink {
  label: string;
  value: string;
  href: string;
  isExternal: boolean;
}

const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "zu.t@northeastern.edu",
    href: "mailto:zu.t@northeastern.edu",
    isExternal: false,
  },
  {
    label: "GitHub",
    value: "github.com/zuitu",
    href: "#",
    isExternal: true,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/zuitu",
    href: "#",
    isExternal: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-5xl mx-auto"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-2xl">
        <h2
          id="contact-heading"
          className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 mb-4 tracking-tight"
        >
          Contact
        </h2>

        <p className="text-slate-600 mb-12 text-base leading-relaxed">
          Open to research collaborations, academic discussions, and
          opportunities in applied economics and data science.
        </p>

        <ul className="space-y-5" role="list">
          {contactLinks.map((link) => (
            <li key={link.label} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-6">
              <span className="text-xs text-slate-400 tracking-widest uppercase w-20 shrink-0">
                {link.label}
              </span>
              <a
                href={link.href}
                className="text-sm sm:text-base text-navy hover:text-navy-800 transition-colors duration-200 underline underline-offset-2"
                {...(link.isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.value}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

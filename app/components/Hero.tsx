export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-6 pt-20 pb-16 max-w-5xl mx-auto"
      aria-label="Introduction"
    >
      <div>
        <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight text-slate-900 mb-5 animate-fade-up">
          Zuitu
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-slate-500 italic font-serif mb-8 animate-fade-up-delay-1">
          Applied economics. Causal inference. Machine learning.
        </p>

        <div className="flex flex-col gap-1 animate-fade-up-delay-2">
          <p className="text-sm sm:text-base text-slate-600 tracking-wide">
            M.S. in Applied Economics
          </p>
          <p className="text-sm sm:text-base text-slate-600 tracking-wide">
            Northeastern University
          </p>
        </div>

        <div className="mt-16 animate-fade-up-delay-3">
          <a
            href="#about"
            className="text-xs text-slate-400 tracking-widest uppercase hover:text-navy transition-colors duration-200"
            aria-label="Scroll to About section"
          >
            Scroll to explore
          </a>
        </div>
      </div>
    </section>
  );
}

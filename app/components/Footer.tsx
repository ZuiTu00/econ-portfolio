export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-slate-200">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="text-xs text-slate-400 tracking-wide">
          Zuitu — M.S. Applied Economics, Northeastern University
        </p>
        <p className="text-xs text-slate-400 tracking-wide">
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}

const skills = [
  "Python",
  "R",
  "Stata",
  "SQL",
  "LangChain",
  "Git",
];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 max-w-5xl mx-auto"
      aria-labelledby="about-heading"
    >
      <div className="max-w-3xl">
        <h2
          id="about-heading"
          className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 mb-12 tracking-tight"
        >
          About
        </h2>

        <div className="space-y-6 text-slate-700 leading-relaxed text-base sm:text-[17px]">
          <p>
            Zuitu is a graduate student in the M.S. in Applied Economics program
            at Northeastern University, where his coursework spans advanced
            macroeconomics, microeconomics, econometrics, time series analysis,
            causal inference, and machine learning for economics. The program
            offers both rigorous theoretical grounding and a strong empirical
            orientation, training students to engage with contemporary problems
            at the intersection of economic analysis and modern computational
            methods. Prior to graduate study, Zuitu developed a foundation in
            quantitative reasoning that has since been substantially extended by
            graduate-level exposure to identification strategies, structural
            modeling, and statistical learning.
          </p>

          <p>
            His current research interests center on three interconnected areas.
            The first is central bank communication: how the Federal Reserve
            constructs and transmits its policy narrative through documents such
            as FOMC minutes, and what information those texts contain beyond what
            is already priced into financial markets. The second is causal machine
            learning for policy evaluation — particularly Double/Debiased ML and
            related semiparametric approaches that allow credible treatment effect
            estimation in high-dimensional settings where traditional linear
            models impose implausible restrictions. The third is applied text
            analytics in macroeconomic contexts, including the use of large
            language models and retrieval-augmented generation to extract
            structured economic content from unstructured policy documents.
          </p>

          <p>
            Methodologically, Zuitu is comfortable working across the full
            empirical workflow — from constructing and cleaning data pipelines,
            through causal identification and robustness analysis, to presenting
            results in reproducible, production-grade formats. His current focus
            is building analysis pipelines that bridge modern ML tooling with the
            identification-first rigor that applied economics demands, ensuring
            that computational sophistication reinforces rather than obscures the
            underlying economic logic.
          </p>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-500 tracking-wide">
            <span className="font-medium text-slate-700">Technical skills — </span>
            {skills.join(", ")}
          </p>
        </div>
      </div>
    </section>
  );
}

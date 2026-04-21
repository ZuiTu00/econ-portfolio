interface Project {
  title: string;
  description: string;
  tags: string[];
  githubHref: string;
}

const projects: Project[] = [
  {
    title: "RAG Pipeline for FOMC Minutes",
    description:
      "Built a retrieval-augmented generation pipeline that ingests FOMC minutes and answers monetary policy questions grounded in the source text. Diagnosed three common failure modes in retrieval quality — chunking strategy, embedding model selection, and retrieval depth — and showed how each maps onto familiar statistical tradeoffs.",
    tags: ["Python", "LangChain", "OpenAI", "ChromaDB", "NLP"],
    githubHref: "#",
  },
  {
    title: "Causal Inference with Double Machine Learning",
    description:
      "Implemented Chernozhukov et al.'s Double/Debiased ML estimator to recover treatment effects in the presence of high-dimensional controls. Compared partially linear and interactive regression specifications and assessed robustness to nuisance function choice across regularization paths.",
    tags: ["Python", "EconML", "scikit-learn", "Causal Inference"],
    githubHref: "#",
  },
  {
    title: "Sovereign Default Risk Engine",
    description:
      "End-to-end sovereign credit risk model combining macroeconomic fundamentals, term-structure signals, and market-implied default probabilities. Outputs country-level risk scores with scenario analysis for rate shocks, stress-tested against historical default episodes.",
    tags: ["Python", "pandas", "Financial Econometrics", "Risk Modeling"],
    githubHref: "#",
  },
];

function Badge({ label }: { label: string }) {
  return (
    <span className="inline-block px-2.5 py-0.5 rounded text-xs font-medium bg-slate-100 text-slate-600 tracking-wide">
      {label}
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col bg-white border border-slate-200 rounded-sm p-6 hover:border-slate-300 transition-colors duration-200">
      <h3 className="font-serif text-lg font-semibold text-slate-900 mb-3 leading-snug">
        {project.title}
      </h3>

      <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-grow">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tags.map((tag) => (
          <Badge key={tag} label={tag} />
        ))}
      </div>

      <a
        href={project.githubHref}
        className="text-xs text-navy hover:text-navy-800 tracking-wide underline underline-offset-2 transition-colors duration-200 self-start"
        aria-label={`View ${project.title} on GitHub`}
      >
        View on GitHub
      </a>
    </article>
  );
}

export default function Research() {
  return (
    <section
      id="research"
      className="py-24 px-6 max-w-5xl mx-auto"
      aria-labelledby="research-heading"
    >
      <h2
        id="research-heading"
        className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 mb-12 tracking-tight"
      >
        Research Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

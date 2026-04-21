interface Interest {
  title: string;
  description: string;
}

const interests: Interest[] = [
  {
    title: "Central Bank Communication",
    description:
      "Studying how the Federal Reserve encodes forward guidance and policy intent in textual documents — FOMC minutes, statements, and speeches — and how those signals propagate through expectations and asset prices.",
  },
  {
    title: "Causal Machine Learning for Policy Evaluation",
    description:
      "Applying semiparametric and double-robust estimators to policy evaluation settings where high-dimensional controls would otherwise bias treatment effect estimates obtained through conventional regression adjustment.",
  },
  {
    title: "Applied Text Analytics in Macroeconomics",
    description:
      "Extracting structured economic content from unstructured policy and financial documents using NLP techniques, topic modeling, and retrieval-augmented generation — with applications to central bank corpora and earnings transcripts.",
  },
];

function InterestCard({ interest }: { interest: Interest }) {
  return (
    <article className="bg-white border border-slate-200 rounded-sm p-6">
      <div className="w-8 h-px bg-navy mb-4" aria-hidden="true" />
      <h3 className="font-serif text-base font-semibold text-slate-900 mb-3 leading-snug">
        {interest.title}
      </h3>
      <p className="text-sm text-slate-600 leading-relaxed">{interest.description}</p>
    </article>
  );
}

export default function Interests() {
  return (
    <section
      id="interests"
      className="py-24 px-6 max-w-5xl mx-auto"
      aria-labelledby="interests-heading"
    >
      <h2
        id="interests-heading"
        className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900 mb-12 tracking-tight"
      >
        Research Interests
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {interests.map((interest) => (
          <InterestCard key={interest.title} interest={interest} />
        ))}
      </div>
    </section>
  );
}

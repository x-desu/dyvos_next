const areas = [
  {
    title: "Diagnosis support",
    body: "Help reviewers move through imaging and findings with less manual sorting.",
  },
  {
    title: "Records and content",
    body: "Keep clinical documents, policies, and case material findable and current.",
  },
  {
    title: "Reporting",
    body: "Turn operational data into reports that leadership and care teams can act on.",
  },
  {
    title: "Team adoption",
    body: "Train the people who will live in the system, not only the people who buy it.",
  },
];

const Section4 = () => {
  return (
    <section id="clients" className="bg-white px-5 py-20 text-[#102028] sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium text-[#0e6e82]">Where we focus</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Built for healthcare operations, not a generic software brief.
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {areas.map((area) => (
            <article key={area.title} className="border border-[#d7e6ea] p-6">
              <h3 className="text-xl font-semibold">{area.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#3a5058]">{area.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Section4;

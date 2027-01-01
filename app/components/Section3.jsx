const steps = [
  {
    title: "Map the work",
    body: "We sit with the clinical and operations flow first: who enters data, who reviews it, and where time is lost.",
  },
  {
    title: "Design the system",
    body: "Screens, models, and reports are shaped around that flow, with access rules and audit needs included from the start.",
  },
  {
    title: "Build and train",
    body: "We ship the software, then train the people who will use it so the new process holds after launch.",
  },
];

const Section3 = () => {
  return (
    <section id="works" className="bg-[#f4f7f8] px-5 py-20 text-[#102028] sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium text-[#0e6e82]">How we work</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          A project moves in three steps.
        </h2>
        <ol className="mt-12 grid gap-8 lg:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-[#0e6e82] pt-5">
              <p className="text-sm font-medium text-[#0e6e82]">Step {index + 1}</p>
              <h3 className="mt-3 text-2xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-base leading-7 text-[#3a5058]">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Section3;

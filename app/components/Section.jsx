const focuses = [
  {
    title: "Clinical clarity",
    body: "Tools that help teams see the right information at the moment a decision is made.",
  },
  {
    title: "Secure records",
    body: "Content and reporting systems built around healthcare data, access, and audit needs.",
  },
  {
    title: "Practical rollout",
    body: "Software and training that staff can adopt without slowing the work of care.",
  },
];

const Section = () => {
  return (
    <section className="bg-[#f4f7f8] px-5 py-20 text-[#102028] sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div>
          <p className="text-sm font-medium text-[#0e6e82]">Who we are</p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            A new studio for healthcare software.
          </h2>
        </div>
        <div>
          <p className="max-w-2xl text-lg leading-8 text-[#3a5058]">
            Dyvos builds AI-driven systems that help healthcare organizations
            work with less friction. Our platforms cover content, reporting, and
            collaboration, so clinical and operations teams can spend more time
            on the work that needs a person.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {focuses.map((item) => (
              <div key={item.title}>
                <h3 className="text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#3a5058]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Section;

import { Bot, Brain, GraduationCap, PanelsTopLeft } from "lucide-react";

const services = [
  {
    title: "AI in diagnosis",
    body: "Imaging and predictive tools that help clinicians review findings earlier and with more context.",
    icon: Bot,
  },
  {
    title: "AI-enabled CMS",
    body: "Content systems for healthcare records, internal knowledge, and the reports teams actually use.",
    icon: PanelsTopLeft,
  },
  {
    title: "Cross-training",
    body: "Training that helps clinical and operations staff adopt new tools without losing the thread of daily work.",
    icon: GraduationCap,
  },
  {
    title: "Healthcare technology",
    body: "Connected systems for patient-care delivery, from intake through follow-up and reporting.",
    icon: Brain,
  },
];

const Section2 = () => {
  return (
    <section
      id="target-about"
      className="bg-[#07151c] px-5 py-20 text-white sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium text-[#7fd0de]">What we build</p>
        <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          Four systems healthcare teams ask us to design.
        </h2>
        <div className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className="bg-[#07151c] p-6 sm:p-8">
                <Icon size={28} strokeWidth={1.75} className="text-[#7fd0de]" />
                <h3 className="mt-5 text-2xl font-semibold">{service.title}</h3>
                <p className="mt-3 max-w-md text-base leading-7 text-[#d7e6ea]">
                  {service.body}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Section2;

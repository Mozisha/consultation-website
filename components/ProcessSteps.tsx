import { Reveal } from "./Reveal";

const steps = [
  { title: "Contact Us", text: "Tell us what you need." },
  {
    title: "Get Guidance",
    text: "Learn the process and requirements.",
  },
  {
    title: "Submit Your Information",
    text: "Provide your documents through the official channels.",
  },
  {
    title: "Track Your Progress",
    text: "We help you follow every update.",
  },
];

export function ProcessSteps() {
  return (
    <ol className="relative grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      <span
        className="absolute top-[30px] right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-accent/0 via-accent/50 to-accent/0 lg:block"
        aria-hidden
      />
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={i * 0.1} className="relative">
          <div className="flex items-center gap-5 lg:flex-col lg:items-start">
            <span className="relative z-10 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border border-accent/50 bg-ivory font-title text-[1.05rem] text-accent-deep">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="font-title text-[1.1rem] leading-tight text-navy lg:mt-4">{step.title}</h3>
          </div>
          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted lg:pr-4">{step.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}

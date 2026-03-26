import Container from "@/app/components/layout/Container";

const experiences = [
  {
    title: "LEAD_SYSTEM_ARCHITECT",
    company: "@NEBULA_CORP",
    description:
      "Refactoring enterprise-level human interaction layers. Reduced UI overhead by 48% via extreme minimalism.",
    years: "2021 :: PRESENT",
  },
  {
    title: "VISUAL_KERNEL_ENGINEER",
    company: "@LUMINA_LABS",
    description:
      "Executed high-fidelity data visualizations for fintech sectors using primitive rendering techniques.",
    years: "2019 :: 2021",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-10 md:py-16">
      <Container>
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-mono-terminal text-2xl md:text-4xl font-bold uppercase">
            02_DEPLOYMENT_HISTORY
          </h2>
        </div>

        <div className="border border-white">
          {experiences.map((item, index) => (
            <div
              key={item.title}
              className={`p-6 md:p-8 ${
                index !== experiences.length - 1 ? "border-b border-white" : ""
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="max-w-3xl">
                  <h3 className="font-mono-terminal text-2xl md:text-3xl font-bold uppercase">
                    {item.title}
                  </h3>
                  <p className="font-mono-terminal text-sm md:text-base mt-2 text-white/90">
                    {item.company}
                  </p>

                  <p className="mt-6 text-sm md:text-base leading-7 text-white/90 max-w-2xl">
                    {item.description}
                  </p>
                </div>

                <div className="self-end border border-white px-4 py-2 font-mono-terminal text-xs md:text-sm md:self-start font-bold uppercase whitespace-nowrap">
                  {item.years}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
import Container from "@/app/components/layout/Container";
import SectionTitle from "@/app/components/layout/SectionTitle";
import CyberButton from "@/app/components/layout/CyberButton";

const featuredProject = {
  label: "TYPE: OS_CORE",
  id: "ID: Q1",
  title: "QUANTUM_OS_KERNEL",
  description:
    "Developing low-level rendering pipelines for spatial computing modules. Zero-latency UI architecture.",
};

const otherProjects = [
  {
    code: "[03_FIN_MOD]",
    title: "VELA_ASSET_PARSER",
    description:
      "Real-time wealth data parsing for terminal-based financial systems.",
    tag: "INTERFACE",
    year: "2023",
    image: "/images/project-one.png",
  },
  {
    code: "[03_AERO_NET]",
    title: "ARCTURUS_UI",
    description:
      "Flight-critical data visualization for sub-orbital delivery networks.",
    tag: "DASHBOARD",
    year: "2023",
    image: "/images/project-two.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-10 md:py-16">
      <Container>
        <div className="flex items-start justify-between gap-4 mb-6">
          <SectionTitle title="03_BUILD_REGISTRY" />
          <p className="hidden md:block font-mono-terminal text-xs uppercase text-white/70 pt-2">
            CATALOG_SIZE: 04_OBJECTS
          </p>
        </div>

        <div className="border border-white">
          <div className="grid md:grid-cols-2 border-b border-white min-h-[460px]">
            <div className="border-b md:border-b-0 md:border-r border-white bg-[#1d3440] flex items-center justify-center p-8">
              <div className="text-center text-white">
                <p className="text-4xl md:text-6xl font-light tracking-wide">
                  PROJECT ONE
                </p>
                <p className="mt-8 text-lg md:text-xl text-white/80">
                  safe for
                  <br />
                  non viral
                </p>
                <p className="mt-10 text-xl md:text-2xl text-white/90">
                  safe room work
                </p>
              </div>
            </div>

            <div className="bg-black p-6 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-[#c000ff] text-white px-2 py-1 font-mono-terminal text-xs font-bold uppercase">
                  {featuredProject.label}
                </span>
                <span className="border border-white px-2 py-1 font-mono-terminal text-xs font-bold uppercase">
                  {featuredProject.id}
                </span>
              </div>

              <h3 className="font-mono-terminal text-4xl md:text-6xl font-bold uppercase leading-none wrap-break-word">
                {featuredProject.title}
              </h3>

              <p className="mt-6 text-sm md:text-base leading-7 text-white/80 max-w-xl">
                {featuredProject.description}
              </p>

              <div className="mt-10">
                <CyberButton>EXECUTE_PREVIEW()</CyberButton>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2">
            {otherProjects.map((project, index) => (
              <div
                key={project.title}
                className={`p-5 md:p-6 ${
                  index === 0 ? "border-b md:border-b-0 md:border-r border-white" : ""
                }`}
              >
                <p className="font-mono-terminal text-xs uppercase text-white/70">
                  {project.code}
                </p>

                <h4 className="mt-4 font-mono-terminal text-2xl md:text-3xl font-bold uppercase">
                  {project.title}
                </h4>

                <p className="mt-3 text-sm md:text-base leading-7 text-white/80 max-w-xl">
                  {project.description}
                </p>

                <div className="mt-6 border border-white overflow-hidden">
                  <div className="h-[180px] md:h-[200px] bg-neutral-200 flex items-center justify-center text-black font-mono-terminal text-sm">
                    IMAGE_PLACEHOLDER
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 font-mono-terminal text-xs uppercase text-white/85">
                  <span>Tag: {project.tag}</span>
                  <span>Year: {project.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
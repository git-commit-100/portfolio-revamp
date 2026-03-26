import Container from "@/app/components/layout/Container";
import SectionTitle from "./layout/SectionTitle";

const skillGroups = [
  {
    title: "STACK.HARDWARE",
    items: ["KERNELS", "TOPOLOGY", "WIREFRAMES"],
  },
  {
    title: "STACK.SOFTWARE",
    items: [
      "RUST",
      "REACT.BIN",
      "TAILWIND.ASM",
      "NEXT.JS",
      "TAILWIND CSS",
      "TYPESCRIPT",
    ],
  },
  {
    title: "STACK.UTILITIES",
    items: ["VIM", "TERMINAL", "GIT_CMD"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-10 md:py-16">
      <Container>
        <div className="text-center mb-8 md:mb-10">
          <h2 className="font-mono-terminal text-2xl md:text-4xl font-bold uppercase">
            03_STACK
          </h2>
        </div>
        <div className="grid md:grid-cols-3 border border-white relative">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className={`p-6 md:p-8 ${
                index !== skillGroups.length - 1
                  ? "border-b md:border-b-0 md:border-r border-white"
                  : ""
              }`}
            >
              <SectionTitle title={group.title} />

              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-white px-3 py-2 font-mono-terminal text-xs md:text-sm font-bold 
                    uppercase hover:scale-110 transition-all duration-300 hover:bg-white hover:text-black"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

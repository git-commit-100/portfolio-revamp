import Container from "@/app/components/layout/Container";

const skillGroups = [
  {
    title: "STACK.HARDWARE",
    items: ["KERNELS", "TOPOLOGY", "WIREFRAMES"],
  },
  {
    title: "STACK.SOFTWARE",
    items: ["RUST", "REACT.BIN", "TAILWIND.ASM"],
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
        <div className="grid md:grid-cols-3 border border-white relative">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className={`p-6 md:p-8 ${
                index !== skillGroups.length - 1 ? "border-b md:border-b-0 md:border-r border-white" : ""
              }`}
            >
              <div className="inline-block border border-white px-2 py-1 font-mono-terminal text-xs font-bold mb-5">
                {group.title}
              </div>

              <div className="flex flex-wrap gap-3">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="border border-white px-3 py-2 font-mono-terminal text-xs md:text-sm font-bold uppercase"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-32 bg-white/15 rounded-full pointer-events-none" />
        </div>
      </Container>
    </section>
  );
}
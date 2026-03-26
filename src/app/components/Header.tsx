import Container from "@/app/components/layout/Container";

const navItems = [
  { label: "01_BIO", href: "#bio" },
  { label: "02_LOGS", href: "#experience" },
  { label: "03_STACK", href: "#skills" },
  { label: "04_REPOS", href: "#projects" },
  { label: "05_PING", href: "#contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-black border-b border-white">
      <Container>
        <div className="flex items-center justify-between py-4">
          <a
            href="#top"
            className="bg-[#00ff3b] text-black px-2 py-1 font-mono-terminal text-sm font-bold"
          >
            [BH@RGAV_KA$HIYA]
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-mono-terminal text-sm text-white hover:text-[#00ff3b] transition"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="border border-[#c000ff] text-white px-3 py-1 text-xs md:text-sm font-mono-terminal hover:bg-[#c000ff] transition"
          >
            ESTABLISH_CONNECTION
          </a>
        </div>
      </Container>
    </header>
  );
}
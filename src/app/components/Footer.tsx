import Container from "@/app/components/layout/Container";

export default function Footer() {
  return (
    <footer className="pt-8 pb-10 md:pt-12 md:pb-12 border-t border-white mt-10">
      <Container>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="bg-[#00ff3b] text-black px-2 py-1 font-mono-terminal text-sm font-bold inline-block w-fit">
            [CODE_ARTIST]
          </div>

          <div className="flex flex-wrap gap-6 font-mono-terminal text-xs uppercase text-white/80">
            <a href="#" className="hover:text-[#00ff3b] transition">
              Git_Hub
            </a>
            <a href="#" className="hover:text-[#00ff3b] transition">
              Tw_X
            </a>
            <a href="#" className="hover:text-[#00ff3b] transition">
              Li_Nd
            </a>
            <a href="#" className="hover:text-[#00ff3b] transition">
              Rss_Feed
            </a>
          </div>

          <p className="font-mono-terminal text-xs uppercase text-white/60">
            © 2024 System.v1.0. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
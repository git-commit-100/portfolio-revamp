import Container from "@/app/components/layout/Container";
import CyberButton from "@/app/components/layout/CyberButton";
import LetterGlitch from "./ui/LetterGlitch";

export default function Hero() {
  return (
    <section className="py-8 md:py-12">
      <Container>
        <div className="grid md:grid-cols-2 border border-white min-h-[520px]">
          <div className="p-6 md:p-10 border-b md:border-b-0 md:border-r border-white flex flex-col justify-between">
            <div>
              <div className="inline-block bg-[#00ff3b] text-black px-2 py-1 text-xs font-mono-terminal font-bold mb-6">
                STATUS: SYSTEM.ONLINE
              </div>

              <h1 className="text-4xl md:text-7xl leading-[0.95] uppercase">
                Architecting
                <br />
                <span className="text-[#00ff3b]">Raw Digital</span>
                <br />
                Structures.
              </h1>

              <div className="mt-8 border border-white p-4 max-w-lg">
                <div className="font-mono-terminal text-sm leading-7 text-[#00ff3b]">
                  <p>&gt; initializing portfolio.sh...</p>
                  <p>&gt; scanning for creative vulnerabilities...</p>
                  <p>&gt; found: human-centric interfaces.</p>
                  <p>&gt; solution: execute brutalist_minimalism.bin</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <CyberButton className="w-full sm:w-auto">
                FETCH_PROJECTS()
              </CyberButton>
              <CyberButton variant="outline" className="w-full sm:w-auto">
                READ_MANIFESTO
              </CyberButton>
            </div>
          </div>

          <div className="hidden w-full h-auto md:flex items-start justify-center">
            {/* <div className="w-full h-full flex items-center justify-center">
              <div className="border border-[#c000ff] p-6">
                <div className="border border-[#c000ff] p-6">
                  <div className="border border-[#c000ff] p-8 text-center">
                    <p className="font-mono-terminal text-xs text-[#c000ff] mb-4">
                      [DATA_VISUALIZATION]
                    </p>
                    <div className="text-[#c000ff] text-4xl">△ △</div>
                  </div>
                </div>
              </div>
            </div> */}
            <LetterGlitch
              glitchSpeed={50}
              centerVignette={false}
              outerVignette={false}
              smooth={true}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

import Container from "@/app/components/layout/Container";

export default function Bio() {
  return (
    <section id="bio" className="py-10 md:py-16">
      <Container>
        <div className="grid md:grid-cols-[320px_1fr] border border-white">
          <div className="border-b md:border-b-0 md:border-r border-white bg-black p-6 md:p-8">
            <div className="inline-block border border-white px-2 py-1 font-mono-terminal text-xl font-bold mb-6">
              01_BIO
            </div>

            <p className="text-sm md:text-base leading-7 max-w-[240px] font-mono-terminal">
              I am a code-first creator. I do not design interfaces; I engineer
              interactions using raw primitives and high-contrast logic.
            </p>

            <div className="mt-8 border border-[#00ff3b] p-4">
              <p className="font-mono-terminal text-xs md:text-sm text-[#00ff3b] font-bold mb-2">
                LOGIC_FIRST
              </p>
              <p className="text-xs md:text-sm leading-6 text-white/90 font-mono">
                Function dictates form. Aesthetics are a side effect of
                efficient execution.
              </p>
            </div>
          </div>

          <div className="bg-[#d9d9d9] text-black p-8 md:p-12 flex items-center">
            <div className="max-w-4xl">
              <h2 className="font-mono-terminal text-3xl md:text-5xl font-bold uppercase leading-tight">
                Abandon the curve.
                <br />
                Embrace the grid.
                <br />
                The interface is the message.
              </h2>

              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-[3px] bg-black" />
                <span className="font-mono-terminal text-xs md:text-sm font-bold uppercase">
                  System_Philosophy
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
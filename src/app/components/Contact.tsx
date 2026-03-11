import Container from "@/app/components/layout/Container";

export default function Contact() {
  return (
    <section id="contact" className="py-10 md:py-16">
      <Container>
        <div className="grid md:grid-cols-2 border border-white">
          <div className="bg-[#d9d9d9] text-black p-8 md:p-10">
            <h2 className="font-mono-terminal text-3xl md:text-5xl uppercase mb-6">
              Initialize_Collaboration?
            </h2>

            <p className="text-sm md:text-base uppercase tracking-wide text-black/70">
              The port is open. Send your packets.
            </p>

            <div className="mt-12 space-y-6 font-mono-terminal text-sm md:text-base uppercase">
              <div className="flex items-center gap-3">
                <span>▣</span>
                <span>root@codeartist.io</span>
              </div>
              <div className="flex items-center gap-3">
                <span>⌘</span>
                <span>node_78: san_francisco</span>
              </div>
            </div>
          </div>

          <div className="bg-black p-8 md:p-10">
            <div className="space-y-6">
              <div>
                <label className="block font-mono-terminal text-xs uppercase text-[#00ff3b] mb-2">
                  Input_Name
                </label>
                <input
                  className="w-full bg-transparent border border-white px-4 py-3 text-white font-mono-terminal outline-none"
                  placeholder="IDENTITY"
                />
              </div>

              <div>
                <label className="block font-mono-terminal text-xs uppercase text-[#00ff3b] mb-2">
                  Input_Protocol
                </label>
                <input
                  className="w-full bg-transparent border border-white px-4 py-3 text-white font-mono-terminal outline-none"
                  placeholder="EMAIL@DOMAIN.SYS"
                />
              </div>

              <div>
                <label className="block font-mono-terminal text-xs uppercase text-[#00ff3b] mb-2">
                  Input_Data
                </label>
                <textarea
                  rows={6}
                  className="w-full bg-transparent border border-white px-4 py-3 text-white font-mono-terminal outline-none resize-none"
                  placeholder="WRITE_YOUR_MESSAGE_HERE..."
                />
              </div>

              <button className="w-full bg-[#00ff3b] text-black border border-[#00ff3b] px-4 py-4 font-mono-terminal font-bold uppercase">
                Send_Packet(True)
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
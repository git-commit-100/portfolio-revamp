import Container from "@/app/components/layout/Container";
import CyberButton from "./layout/CyberButton";
import { FaLocationCrosshairs } from "react-icons/fa6";
import { TbBox } from "react-icons/tb";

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

            <div className="mt-8 space-y-6 font-mono-terminal text-sm md:text-base uppercase">
              <div className="flex items-center gap-3">
                <TbBox className="text-xl" />
                <span>root@codeartist.io</span>
              </div>
              <div className="flex items-center gap-3">
                <FaLocationCrosshairs className="text-xl" />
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

              <CyberButton variant="filled" className="w-full">
                Send_Packet(True)
              </CyberButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

import { ReactNode } from "react";
import clsx from "clsx";

type CyberButtonProps = {
  children: ReactNode;
  variant?: "filled" | "outline";
  className?: string;
};

export default function CyberButton({
  children,
  variant = "filled",
  className = "",
}: CyberButtonProps) {
  return (
    <button
      className={clsx(
        "px-5 py-3 border text-sm md:text-base font-mono-terminal uppercase tracking-wide transition cursor-pointer",
        variant === "filled" &&
          "bg-[#00ff3b] text-black border-[#00ff3b] hover:opacity-90",
        variant === "outline" &&
          "bg-transparent text-white border-white hover:bg-white hover:text-black",
        className
      )}
    >
      {children}
    </button>
  );
}
type SectionTitleProps = {
    title: string;
  };
  
  export default function SectionTitle({ title }: SectionTitleProps) {
    return (
      <div className="mb-6">
        <span className="inline-block bg-[#00ff3b] text-black px-2 py-1 text-sm md:text-base font-mono-terminal font-bold">
          {title}
        </span>
      </div>
    );
  }
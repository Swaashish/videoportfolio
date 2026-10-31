const creativeTools = [
  {
    name: "Premiere Pro",
    short: "Pr",
    color: "#9999FF",
    category: "VIDEO EDITING",
  },
  {
    name: "After Effects",
    short: "Ae",
    color: "#9999FF",
    category: "MOTION GRAPHICS",
  },
  {
    name: "Photoshop",
    short: "Ps",
    color: "#31A8FF",
    category: "THUMBNAIL DESIGN",
  },
  {
    name: "CapCut",
    short: "Cc",
    color: "#FFFFFF",
    category: "VIDEO EDITING",
  },
  {
    name: "DaVinci Resolve",
    short: "DaV",
    color: "#FFAB40",
    category: "COLOR GRADING",
  },
  {
    name: "Canva",
    short: "Ca",
    color: "#00C4CC",
    category: "GRAPHIC DESIGN",
  },
];

const LogoIcon = ({ tool }) => {
  return (
    <div className="flex-none flex items-center gap-4 marquee-item group">
      <div
        className="w-14 h-14 rounded-xl border border-white/10 bg-[#191919] flex items-center justify-center text-xl font-bold transition-all duration-300 group-hover:border-lime-400/50 group-hover:-translate-y-1"
        style={{ color: tool.color }}
      >
        {tool.short}
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-white text-sm md:text-base font-semibold whitespace-nowrap">
          {tool.name}
        </span>

        <span className="text-white/30 text-[9px] font-mono tracking-widest whitespace-nowrap">
          {tool.category}
        </span>
      </div>
    </div>
  );
};

const LogoShowcase = () => (
  <section className="relative w-full py-10 md:py-16 overflow-hidden">

   

    <div className="relative">

      <div className="gradient-edge" />
      <div className="gradient-edge" />

      <div className="marquee h-28">
        <div className="marquee-box md:gap-16 gap-10">

          {[...creativeTools, ...creativeTools].map((tool, index) => (
            <LogoIcon key={`${tool.name}-${index}`} tool={tool} />
          ))}

        </div>
      </div>

    </div>
  </section>
);

export default LogoShowcase;
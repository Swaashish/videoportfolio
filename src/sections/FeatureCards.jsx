const reasons = [
  {
    number: "01",
    icon: "✳",
    title: "Storytelling First",
    desc: "I don't just cut clips together. I create a flow that captures attention, builds emotion and keeps viewers watching.",
  },
  {
    number: "02",
    icon: "◉",
    title: "Attention to Detail",
    desc: "From precise cuts to sound design and color grading, every little detail matters in creating a polished video.",
  },
  {
    number: "03",
    icon: "▣",
    title: "Creativity That Clicks",
    desc: "Eye-catching thumbnails and visuals designed to spark curiosity and make your content stand out.",
  },
  {
    number: "04",
    icon: "↗",
    title: "Reliable Collaboration",
    desc: "Clear communication, an open mind to feedback and a commitment to delivering quality work on time.",
  },
];

const FeatureCards = () => (
  <section className="w-full px-5 md:px-10 lg:px-16 py-24">
    <div className="max-w-[1500px] mx-auto">

      <div className="mb-14">
        <p className="text-lime-400 font-mono text-sm tracking-[0.3em] mb-5">
          THE DIFFERENCE / 04
        </p>

        <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight">
          Why Work
          <span
            className="ml-3 text-transparent"
            style={{ WebkitTextStroke: "1px #ffffff" }}
          >
            With Me?
          </span>
        </h2>

        <p className="text-white/40 mt-5 max-w-lg text-base leading-relaxed">
          Good editing makes a video look better. Great editing makes
          people feel something. Here's what I bring to every project.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

        {reasons.map((reason) => (
          <div
            key={reason.number}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#151515] p-7 md:p-9 transition-all duration-500 hover:border-lime-400/50 hover:-translate-y-1"
          >
            <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-lime-400/5 blur-3xl group-hover:bg-lime-400/15 transition-all duration-500" />

            <div className="relative z-10 flex justify-between items-start">

              <div className="w-14 h-14 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-lime-400 text-2xl group-hover:bg-lime-400 group-hover:text-black transition-all duration-300">
                {reason.icon}
              </div>

              <span className="text-white/25 font-mono text-sm tracking-widest">
                {reason.number}
              </span>

            </div>

            <div className="relative z-10 mt-10">

              <h3 className="text-white text-2xl font-semibold mb-4 group-hover:text-lime-400 transition-colors duration-300">
                {reason.title}
              </h3>

              <p className="text-white/45 text-base leading-relaxed max-w-md">
                {reason.desc}
              </p>

            </div>

            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-lime-400 group-hover:w-full transition-all duration-500" />

          </div>
        ))}

      </div>
    </div>
  </section>
);

export default FeatureCards;
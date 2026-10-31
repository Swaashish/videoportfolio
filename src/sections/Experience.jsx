import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const highlights = [
  { number: "02+", label: "Years of Creativity" },
  { number: "50+", label: "Creative Projects" },
  { number: "04", label: "Creative Tools" },
];

const Experience = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".about-content",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );

      gsap.fromTo(
        ".about-visual",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full px-5 md:px-10 lg:px-20 py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <p className="text-lime-400 font-mono text-sm tracking-[0.3em] mb-5">
            05 — THE PERSON BEHIND THE FRAME
          </p>

          <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight">
            More Than
            <span
              className="ml-3 text-transparent"
              style={{ WebkitTextStroke: "1px #ffffff" }}
            >
              Just Editing.
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <div className="space-y-8">

            <div className="about-content">
              <p className="text-lime-400 text-xs font-mono tracking-[0.25em] mb-4">
                HELLO, I'M ASHISH
              </p>

              <h3 className="text-white text-3xl md:text-5xl font-semibold leading-tight">
                I turn ordinary footage into
                <span className="text-lime-400"> extraordinary stories.</span>
              </h3>
            </div>

            <p className="about-content text-white/50 text-base md:text-lg leading-relaxed">
              I'm a video editor and thumbnail designer passionate about
              creating visuals that capture attention and keep people watching.
              I believe great editing isn't just about effects and transitions.
              It's about storytelling, emotion, timing and detail.
            </p>

            <p className="about-content text-white/50 text-base md:text-lg leading-relaxed">
              From cinematic sequences to engaging short-form content,
              I enjoy transforming ideas into visual experiences that
              connect with audiences.
            </p>

            <div className="about-content flex flex-wrap gap-3">
              {["VIDEO EDITING", "STORYTELLING", "THUMBNAIL DESIGN", "CREATIVE THINKING"].map((skill) => (
                <span
                  key={skill}
                  className="border border-white/10 rounded-full px-4 py-2 text-white/60 text-[10px] tracking-widest font-mono hover:border-lime-400 hover:text-lime-400 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="about-content grid grid-cols-3 gap-4 pt-8 border-t border-white/10">
              {highlights.map((item) => (
                <div key={item.label}>
                  <h4 className="text-lime-400 text-3xl md:text-4xl font-bold">
                    {item.number}
                  </h4>

                  <p className="text-white/40 text-[10px] md:text-xs mt-2 tracking-wider">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>

          </div>

          <div className="about-visual relative">

            <div className="relative aspect-[4/5] max-h-[550px] overflow-hidden rounded-2xl border border-white/10 bg-[#171717]">

              <img
                src="/images/about.jpg"
                alt="Creative workspace"
                className="w-full h-full object-cover opacity-70"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 p-8">
                <p className="text-lime-400 text-xs tracking-[0.3em] font-mono mb-3">
                  THE CREATIVE MIND
                </p>

                <h3 className="text-white text-4xl md:text-5xl font-bold">
                  ASHISH<span className="text-lime-400">.</span>
                </h3>

                <p className="text-white/60 mt-3 text-sm tracking-widest">
                  VIDEO EDITOR & THUMBNAIL DESIGNER
                </p>
              </div>

              <div className="absolute top-6 right-6 border border-white/20 rounded-full px-4 py-2 backdrop-blur-md">
                <span className="text-white text-[10px] tracking-widest">
                  AVAILABLE FOR PROJECTS
                </span>
              </div>

            </div>

            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-lime-400/60 rounded-bl-xl pointer-events-none" />

            <div className="absolute -top-4 -right-4 w-24 h-24 border-r-2 border-t-2 border-lime-400/60 rounded-tr-xl pointer-events-none" />

          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;
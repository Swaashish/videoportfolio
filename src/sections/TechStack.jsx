import { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import TitleHeader from "../components/TitleHeader";

const editingSkills = [
  {
    name: "Color Grading",
    description: "Creating cinematic looks and consistent visual tones.",
    number: "01",
    icon: "◉",
  },
  {
    name: "Green Screen Removal",
    description: "Chroma keying and clean background replacement.",
    number: "02",
    icon: "▧",
  },
  {
    name: "Motion Graphics",
    description: "Adding movement, animated elements and visual effects.",
    number: "03",
    icon: "✳",
  },
  {
    name: "Storytelling",
    description: "Building engaging narratives through thoughtful editing.",
    number: "04",
    icon: "▶",
  },
  {
    name: "Sound Design",
    description: "Sound effects, audio layering and background music.",
    number: "05",
    icon: "♫",
  },
  {
    name: "Transitions & Effects",
    description: "Smooth transitions and creative visual effects.",
    number: "06",
    icon: "✧",
  },
  {
    name: "Typography",
    description: "Creative text animations and visual hierarchy.",
    number: "07",
    icon: "T",
  },
  {
    name: "Social Media Editing",
    description: "Creating engaging content for Reels and YouTube.",
    number: "08",
    icon: "▣",
  },
];

const softwareSkills = [
  {
    name: "Adobe Premiere Pro",
    description: "Professional video editing and storytelling.",
    number: "01",
    icon: "Pr",
    color: "#9999FF",
  },
  {
    name: "CapCut",
    description: "Short-form video editing and creative effects.",
    number: "02",
    icon: "Cc",
    color: "#FFFFFF",
  },
  {
    name: "Adobe Photoshop",
    description: "Thumbnail design and image manipulation.",
    number: "03",
    icon: "Ps",
    color: "#31A8FF",
  },
  {
    name: "Canva",
    description: "Creative graphics and social media designs.",
    number: "04",
    icon: "C",
    color: "#00C4CC",
  },
];

const TechStack = () => {
  const [activeTab, setActiveTab] = useState("skills");
  const gridRef = useRef(null);

  const currentItems =
    activeTab === "skills" ? editingSkills : softwareSkills;

  useGSAP(
    () => {
      gsap.fromTo(
        ".skill-card",
        {
          y: 30,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    },
    {
      scope: gridRef,
      dependencies: [activeTab],
    }
  );

  return (
    <section
      id="skills"
      className="section-padding px-5 md:px-10"
    >
      <div className="w-full max-w-7xl mx-auto">

        <TitleHeader
          title="The Skills Behind Every Frame"
          sub=" MY CREATIVE TOOLKIT"
        />

        <div className="flex justify-center mt-12 mb-12">
          <div className="inline-flex items-center gap-2 p-2 rounded-full border border-white/10 bg-[#151515]">

            <button
              onClick={() => setActiveTab("skills")}
              className={`px-6 md:px-9 py-3 rounded-full text-xs md:text-sm font-mono tracking-widest transition-all duration-300 ${
                activeTab === "skills"
                  ? "bg-lime-400 text-black"
                  : "text-white/50 hover:text-white"
              }`}
            >
              EDITING SKILLS
            </button>

            <button
              onClick={() => setActiveTab("software")}
              className={`px-6 md:px-9 py-3 rounded-full text-xs md:text-sm font-mono tracking-widest transition-all duration-300 ${
                activeTab === "software"
                  ? "bg-lime-400 text-black"
                  : "text-white/50 hover:text-white"
              }`}
            >
              SOFTWARE
            </button>

          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {currentItems.map((item) => (
            <div
              key={item.number}
              className="skill-card group relative min-h-[220px] p-6 rounded-2xl border border-white/10 bg-[#151515] overflow-hidden transition-all duration-300 hover:border-lime-400/50 hover:-translate-y-1"
            >

              <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-lime-400/5 blur-3xl group-hover:bg-lime-400/15 transition-all duration-500" />

              <div className="relative z-10 flex justify-between items-start">

                <div
                  className="w-12 h-12 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-xl font-bold"
                  style={{
                    color: item.color || "#C5FF41",
                  }}
                >
                  {item.icon}
                </div>

                <span className="text-white/30 text-xs font-mono tracking-widest">
                  {item.number}
                </span>

              </div>

              <div className="relative z-10 mt-9">

                <h3 className="text-white text-lg font-semibold mb-2 group-hover:text-lime-400 transition-colors">
                  {item.name}
                </h3>

                <p className="text-white/40 text-sm leading-relaxed">
                  {item.description}
                </p>

              </div>

              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-lime-400 group-hover:w-full transition-all duration-500" />

            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mt-8 border-t border-white/10 pt-5">

          <p className="text-white/30 text-[10px] md:text-xs font-mono tracking-widest">
            {activeTab === "skills"
              ? "CREATIVE & TECHNICAL SKILLS"
              : "TOOLS OF THE TRADE"}
          </p>

          <p className="text-lime-400 text-xs font-mono tracking-widest">
            {String(currentItems.length).padStart(2, "0")} ITEMS
          </p>

        </div>

      </div>
    </section>
  );
};

export default TechStack;
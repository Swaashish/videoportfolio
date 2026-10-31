import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const categories = [
  "ALL",
  "YOUTUBE VIDEOS",
  "INSTAGRAM REELS",
  "CINEMATIC EDITS",
  "MOTIVATIONAL",
  "PROMOTIONAL",
];

// Add your Cloudinary URLs here
const projects = [
  {
    id: 1,
    title: "Beyond The Mountains",
    category: "CINEMATIC EDITS",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&q=85",
    video: "",
    duration: "0:48",
    type: "MP4",
  },
  {
    id: 2,
    title: "Tokyo After Dark",
    category: "INSTAGRAM REELS",
    image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85",
    video: "",
    duration: "1:24",
    type: "MP4",
  },
  {
    id: 3,
    title: "The Art of Discipline",
    category: "MOTIVATIONAL",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85",
    video: "",
    duration: "0:59",
    type: "MP4",
  },
  {
    id: 4,
    title: "A Different Perspective",
    category: "YOUTUBE VIDEOS",
    image: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=85",
    video: "",
    duration: "8:42",
    type: "YOUTUBE",
  },
  {
    id: 5,
    title: "Chasing The Light",
    category: "CINEMATIC EDITS",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85",
    video: "",
    duration: "0:36",
    type: "MP4",
  },
  {
    id: 6,
    title: "Brand In Motion",
    category: "PROMOTIONAL",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=85",
    video: "",
    duration: "0:45",
    type: "MP4",
  },
  {
    id: 7,
    title: "The Journey Begins",
    category: "INSTAGRAM REELS",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85",
    video: "",
    duration: "0:32",
    type: "MP4",
  },
];

const ShowcaseSection = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);

  const filteredProjects =
    activeCategory === "ALL"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  // Close popup with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling when video popup is open
  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  useGSAP(
    () => {
      gsap.fromTo(
        ".showcase-heading",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
          },
        }
      );

      gsap.fromTo(
        ".video-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
        }
      );
    },
    { scope: sectionRef, dependencies: [activeCategory] }
  );

  return (
    <section
      id="video-work"
      ref={sectionRef}
      className="w-full px-5 md:px-10 lg:px-16 py-16 md:py-24"
    >
      <div className="max-w-[1400px] mx-auto">

        {/* Heading */}
        <div className="showcase-heading flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">

          <div>
            <p className="text-lime-400 font-mono text-xs tracking-[0.3em] mb-3">
              02 — VIDEO EDITING
            </p>

            <h2 className="text-white text-4xl md:text-5xl font-bold tracking-tight">
              Selected
              <span
                className="ml-3 text-transparent"
                style={{ WebkitTextStroke: "1px #ffffff" }}
              >
                Edits
              </span>
            </h2>
          </div>

          <p className="text-white/40 font-mono text-xs tracking-[0.2em]">
            {String(filteredProjects.length).padStart(2, "0")} PROJECTS
          </p>

        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-8">

          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full border text-[10px] md:text-xs font-mono tracking-wider transition-all duration-300 ${
                activeCategory === category
                  ? "bg-lime-400 text-black border-lime-400"
                  : "bg-transparent text-white/50 border-white/10 hover:border-lime-400/60 hover:text-lime-400"
              }`}
            >
              {category}
            </button>
          ))}

        </div>

        {/* Video grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-9">

          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="video-card group cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >

              <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#191919]">

                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/15 group-hover:bg-black/40 transition-all duration-300" />

                <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[9px] font-mono tracking-wider px-2.5 py-1.5 rounded-md">
                  {project.type}
                </span>

                <span className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] font-mono px-2.5 py-1.5 rounded-md">
                  {project.duration}
                </span>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-12 h-12 rounded-full bg-lime-400 text-black flex items-center justify-center text-lg shadow-xl scale-90 group-hover:scale-100 transition-transform duration-300">
                    ▶
                  </div>
                </div>

              </div>

              <div className="flex justify-between items-start gap-3 mt-3">

                <div>
                  <p className="text-lime-400 text-[9px] font-mono tracking-[0.15em] mb-1.5">
                    {project.category}
                  </p>

                  <h3 className="text-white text-sm md:text-base font-semibold group-hover:text-lime-400 transition-colors">
                    {project.title}
                  </h3>
                </div>

                <span className="text-white/30 text-base group-hover:text-lime-400 group-hover:-translate-y-1 group-hover:translate-x-1 transition-all">
                  ↗
                </span>

              </div>

            </div>
          ))}

        </div>
      </div>

      {/* Video popup */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedProject(null)}
        >

          <div
            className="max-w-5xl w-full relative"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="flex justify-between items-center mb-4">

              <div>
                <p className="text-lime-400 text-[10px] font-mono tracking-widest mb-1">
                  {selectedProject.category}
                </p>

                <h3 className="text-white text-lg md:text-2xl font-bold">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="text-white/60 hover:text-lime-400 text-3xl transition-colors"
                aria-label="Close video"
              >
                ×
              </button>

            </div>

            <div className="aspect-video w-full bg-black rounded-xl overflow-hidden border border-white/10">

              {selectedProject.video ? (
                selectedProject.type === "YOUTUBE" ? (
                  <iframe
                    src={selectedProject.video}
                    title={selectedProject.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                ) : (
                  <video
                    key={selectedProject.video}
                    src={selectedProject.video}
                    poster={selectedProject.image}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    className="w-full h-full"
                  >
                    Your browser does not support video playback.
                  </video>
                )
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-center p-6">
                  <span className="text-lime-400 text-4xl mb-4">▶</span>

                  <p className="text-white text-lg font-semibold">
                    Video coming soon
                  </p>

                  <p className="text-white/40 text-sm mt-2">
                    Upload your video to Cloudinary and add its URL to this project.
                  </p>
                </div>
              )}

            </div>

            <p className="text-white/30 text-xs mt-4 font-mono tracking-wider">
              VIDEO PORTFOLIO / {String(selectedProject.id).padStart(2, "0")}
            </p>

          </div>
        </div>
      )}

    </section>
  );
};

export default ShowcaseSection;
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

/*
  AUTOMATIC VIDEO DISCOVERY
  Put videos inside:
  src/assets/portfolio/<folder-name>/<video-file>.mp4

  Supported folders:
  ugc, real estate, real-estate, tech, doctor, fashion,
  influencer, brand, intd, interior-design

  Supported formats: MP4 and WebM.
*/

const videoFiles = import.meta.glob(
  "/src/assets/portfolio/**/*.{mp4,MP4,webm,WEBM}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

const categories = [
  "ALL",
  "UGC",
  "REAL ESTATE",
  "INTERIOR DESIGN",
  "TECH",
  "DOCTOR",
  "INFLUENCER",
  "BRAND / PRODUCT",
];

const categoryThemes = {
  ALL: { accent: "#c3f53c" },
  UGC: { accent: "#fb8cba" },
  "REAL ESTATE": { accent: "#e9b96e" },
  "INTERIOR DESIGN": { accent: "#d6a7ff" },
  TECH: { accent: "#65a9ff" },
  DOCTOR: { accent: "#63d7e8" },
  INFLUENCER: { accent: "#b69aff" },
  "BRAND / PRODUCT": { accent: "#c3f53c" },
};

const folderCategoryMap = {
  ugc: "UGC",
  "real estate": "REAL ESTATE",
  "real-estate": "REAL ESTATE",
  real_estate: "REAL ESTATE",
  intd: "INTERIOR DESIGN",
  "interior design": "INTERIOR DESIGN",
  "interior-design": "INTERIOR DESIGN",
  interior_design: "INTERIOR DESIGN",
  tech: "TECH",
  doctor: "DOCTOR",
  fashion: "INFLUENCER",
  influencer: "INFLUENCER",
  brand: "BRAND / PRODUCT",
  "brand product": "BRAND / PRODUCT",
  "brand-product": "BRAND / PRODUCT",
  brand_product: "BRAND / PRODUCT",
};

const formatTitle = (filename) =>
  filename
    .replace(/\.[^.]+$/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const formatDuration = (seconds) => {
  if (!Number.isFinite(seconds) || seconds <= 0) return "";

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins}:${String(secs).padStart(2, "0")}`;
};

// Automatically discover and organize videos.
const projects = Object.entries(videoFiles)
  .map(([filePath, videoUrl], index) => {
    const cleanPath = filePath.replace(/\\/g, "/");
    const parts = cleanPath.split("/");
    const folderName = parts[parts.length - 2].toLowerCase();
    const filename = parts[parts.length - 1];
    const category = folderCategoryMap[folderName];

    if (!category) return null;

    return {
      id: index + 1,
      title: formatTitle(filename),
      category,
      video: videoUrl,
      image: "",
      duration: "",
      type: filename.toLowerCase().endsWith(".webm") ? "WEBM" : "MP4",
    };
  })
  .filter(Boolean)

  // UGC videos first, then all other categories.
  .sort((a, b) => {
    if (a.category === "UGC" && b.category !== "UGC") return -1;
    if (b.category === "UGC" && a.category !== "UGC") return 1;

    return (
      a.category.localeCompare(b.category) ||
      a.title.localeCompare(b.title)
    );
  })

  .map((project, index) => ({ ...project, id: index + 1 }));

// Generate thumbnails from actual video files.
const VideoThumbnail = ({ project, accent, onDuration }) => {
  const videoRef = useRef(null);
  const [thumbnail, setThumbnail] = useState("");
  const [failed, setFailed] = useState(false);

  const captureFrame = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) return;

    try {
      const canvas = document.createElement("canvas");

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;

      const context = canvas.getContext("2d");

      context.drawImage(video, 0, 0, canvas.width, canvas.height);

      setThumbnail(canvas.toDataURL("image/jpeg", 0.78));
    } catch {
      setFailed(true);
    }
  };

  const handleMetadata = () => {
    const video = videoRef.current;

    if (!video) return;

    onDuration(project.id, formatDuration(video.duration));

    const seekTo = Math.min(0.7, Math.max(0, video.duration / 4));

    if (seekTo === 0) {
      captureFrame();
    } else {
      video.currentTime = seekTo;
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        src={project.video}
        muted
        playsInline
        preload="metadata"
        onLoadedMetadata={handleMetadata}
        onSeeked={captureFrame}
        onError={() => setFailed(true)}
        className="absolute w-px h-px opacity-0 pointer-events-none"
        aria-hidden="true"
        tabIndex={-1}
      />

      {thumbnail ? (
        <img
          src={thumbnail}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            background: `radial-gradient(circle at 50% 40%, ${accent}30, transparent 58%), #191919`,
          }}
        >
          <span className="text-white/35 text-xs font-mono tracking-widest">
            {failed ? "PREVIEW UNAVAILABLE" : "LOADING PREVIEW"}
          </span>
        </div>
      )}
    </>
  );
};

const ShowcaseSection = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState(null);
  const [durations, setDurations] = useState({});
  const sectionRef = useRef(null);

  const filteredProjects = useMemo(
    () =>
      activeCategory === "ALL"
        ? projects
        : projects.filter((project) => project.category === activeCategory),
    [activeCategory]
  );

  const activeTheme = categoryThemes[activeCategory] || categoryThemes.ALL;

  const updateDuration = (id, duration) => {
    if (!duration) return;

    setDurations((current) =>
      current[id] === duration ? current : { ...current, [id]: duration }
    );
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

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

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => {
            const theme = categoryThemes[category] || categoryThemes.ALL;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className="px-4 py-2 rounded-full border text-[10px] md:text-xs font-mono tracking-wider transition-all duration-300"
                style={
                  isActive
                    ? {
                        backgroundColor: theme.accent,
                        borderColor: theme.accent,
                        color: "#080808",
                      }
                    : {
                        backgroundColor: "transparent",
                        borderColor: "rgba(255,255,255,0.10)",
                        color: "rgba(255,255,255,0.50)",
                      }
                }
                onMouseEnter={(event) => {
                  if (!isActive) {
                    event.currentTarget.style.borderColor = theme.accent;
                    event.currentTarget.style.color = theme.accent;
                  }
                }}
                onMouseLeave={(event) => {
                  if (!isActive) {
                    event.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.10)";
                    event.currentTarget.style.color =
                      "rgba(255,255,255,0.50)";
                  }
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Video Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-9">
            {filteredProjects.map((project) => {
              const accent =
                categoryThemes[project.category]?.accent ||
                categoryThemes.ALL.accent;

              return (
                <div
                  key={project.id}
                  className="video-card group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#191919]">

                    <VideoThumbnail
                      project={project}
                      accent={accent}
                      onDuration={updateDuration}
                    />

                    <div className="absolute inset-0 bg-black/15 group-hover:bg-black/40 transition-all duration-300" />

                    <span className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-white text-[9px] font-mono tracking-wider px-2.5 py-1.5 rounded-md">
                      {project.type}
                    </span>

                    <span className="absolute bottom-3 right-3 bg-black/70 text-white text-[10px] font-mono px-2.5 py-1.5 rounded-md">
                      {durations[project.id] || "VIDEO"}
                    </span>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                      <div
                        className="w-12 h-12 rounded-full text-black flex items-center justify-center text-lg shadow-xl scale-90 group-hover:scale-100 transition-transform duration-300"
                        style={{ backgroundColor: accent }}
                      >
                        ▶
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-start gap-3 mt-3">
                    <div>
                      <p
                        className="text-[9px] font-mono tracking-[0.15em] mb-1.5"
                        style={{ color: accent }}
                      >
                        {project.category}
                      </p>

                      <h3
                        className="text-white text-sm md:text-base font-semibold transition-colors"
                        onMouseEnter={(event) => {
                          event.currentTarget.style.color = accent;
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.color = "#ffffff";
                        }}
                      >
                        {project.title}
                      </h3>
                    </div>

                    <span className="text-white/30 text-base group-hover:-translate-y-1 group-hover:translate-x-1 transition-all">
                      ↗
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="border border-white/10 rounded-xl py-16 text-center">
            <p className="text-white/60 text-sm">
              No videos found in this category.
            </p>

            <p className="text-white/30 text-xs mt-2">
              Add video files to the matching folder inside src/assets/portfolio/.
            </p>
          </div>
        )}
      </div>

      {/* Video Player Modal */}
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
                <p
                  className="text-[10px] font-mono tracking-widest mb-1"
                  style={{
                    color:
                      categoryThemes[selectedProject.category]?.accent ||
                      categoryThemes.ALL.accent,
                  }}
                >
                  {selectedProject.category}
                </p>

                <h3 className="text-white text-lg md:text-2xl font-bold">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedProject(null)}
                className="text-white/60 hover:text-white text-3xl transition-colors"
                aria-label="Close video"
              >
                ×
              </button>
            </div>

            <div className="aspect-video w-full bg-black rounded-xl overflow-hidden border border-white/10">
              <video
                key={selectedProject.video}
                src={selectedProject.video}
                controls
                autoPlay
                playsInline
                preload="none"
                className="w-full h-full"
              >
                Your browser does not support video playback.
              </video>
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
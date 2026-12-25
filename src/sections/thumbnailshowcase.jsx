import { useState, useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Automatically import all thumbnail images
const thumbnailFiles = import.meta.glob(
  "/src/asset/thumbnail/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

// Generate thumbnail data automatically
const thumbnails = Object.entries(thumbnailFiles)
  .map(([path, image]) => {
    const filename = path.split("/").pop();
    const name = filename.replace(/\.[^/.]+$/, "");

    const parts = name.split(/[-_]/);

    const category = parts[0]
      .replace(/\b\w/g, (char) => char.toUpperCase());

    const title = parts
      .slice(1)
      .join(" ")
      .replace(/\b\w/g, (char) => char.toUpperCase());

    return {
      id: name,
      title: title || category,
      category,
      image,
    };
  })
  .sort((a, b) => a.category.localeCompare(b.category));


const ThumbnailShowcase = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const sectionRef = useRef(null);

  // Close preview with Escape key
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Prevent background scrolling while preview is open
  useEffect(() => {
    document.body.style.overflow = selectedImage ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage]);

  // Scroll animations
  useGSAP(
    () => {
      gsap.fromTo(
        ".thumbnail-card",
        {
          y: 40,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    },
    {
      scope: sectionRef,
      dependencies: [thumbnails.length],
      revertOnUpdate: true,
    }
  );

  return (
    <section
      id="thumbnails"
      ref={sectionRef}
      className="w-full px-5 md:px-10 lg:px-16 py-20 md:py-28"
    >
      <div className="max-w-[1500px] mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">

          <div>
            <p className="text-lime-400 font-mono text-xs tracking-[0.3em] mb-4">
              03 — THUMBNAIL DESIGN
            </p>

            <h2 className="text-white text-4xl md:text-6xl font-bold tracking-tight">
              Click-worthy
              <span
                className="ml-3 text-transparent"
                style={{
                  WebkitTextStroke: "1px #ffffff",
                }}
              >
                Visuals.
              </span>
            </h2>
          </div>

          <p className="text-white/40 font-mono text-xs tracking-widest">
            {String(thumbnails.length).padStart(2, "0")} DESIGNS
          </p>

        </div>

        {/* Empty State */}
        {thumbnails.length === 0 ? (
          <div className="border border-white/10 rounded-xl p-12 text-center">
            <p className="text-white/50 font-mono text-sm">
              No thumbnails found.
            </p>

            <p className="text-white/30 text-xs mt-3">
              Add images to src/assets/thumbnails/
            </p>
          </div>
        ) : (

          /* Thumbnail Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            {thumbnails.map((thumbnail, index) => (
              <button
                type="button"
                key={thumbnail.id}
                className="thumbnail-card group text-left cursor-pointer"
                onClick={() => setSelectedImage(thumbnail)}
                aria-label={`Preview ${thumbnail.title}`}
              >

                <div className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-[#191919]">

                  <img
                    src={thumbnail.image}
                    alt={thumbnail.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300" />

                  {/* Category */}
                  <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-2 rounded-md">
                    <span className="text-lime-400 text-[9px] font-mono tracking-widest">
                      {thumbnail.category}
                    </span>
                  </div>

                  {/* Preview Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="w-12 h-12 rounded-full border border-white/60 bg-black/50 flex items-center justify-center text-white text-xl">
                      ↗
                    </span>
                  </div>

                </div>

                {/* Thumbnail Information */}
                <div className="flex justify-between items-center mt-3">

                  <h3 className="text-white/80 text-sm md:text-base font-medium group-hover:text-lime-400 transition-colors">
                    {thumbnail.title}
                  </h3>

                  <span className="text-white/30 font-mono text-xs">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

              </button>
            ))}

          </div>
        )}

      </div>

      {/* Full Screen Image Preview */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedImage(null)}
        >

          <div
            className="relative max-w-6xl w-full"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Preview Header */}
            <div className="flex justify-between items-center mb-4">

              <div>
                <p className="text-lime-400 text-[10px] font-mono tracking-widest mb-1">
                  {selectedImage.category}
                </p>

                <h3 className="text-white text-lg md:text-xl font-semibold">
                  {selectedImage.title}
                </h3>
              </div>

              <button
                onClick={() => setSelectedImage(null)}
                className="text-white/60 hover:text-lime-400 text-3xl transition-colors"
                aria-label="Close image preview"
              >
                ×
              </button>

            </div>

            {/* Full Image */}
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[75vh] object-contain rounded-xl border border-white/10"
            />

            <p className="text-white/30 text-[10px] font-mono tracking-widest mt-4">
              THUMBNAIL DESIGN / {selectedImage.category.toUpperCase()}
            </p>

          </div>

        </div>
      )}

    </section>
  );
};

export default ThumbnailShowcase;

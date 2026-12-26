
import { useEffect, useState, lazy, Suspense } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Button from "../components/Button";

// Load the 3D component only when needed.
const HeroExperience = lazy(
  () => import("../components/models/hero_models/HeroExperience")
);

const Hero = () => {
  const [show3D, setShow3D] = useState(() =>
    window.matchMedia("(min-width: 768px)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleResize = () => {
      setShow3D(mediaQuery.matches);
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power2.inOut",
      }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="hero-layout">
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>I EDIT.</h1>
              <h1>I CREATE.</h1>
              <h1>I TELL STORIES.</h1>

              <h2 className="text-white-50 text-xl md:text-2xl mt-5">
                Video Editor & Thumbnail Designer
              </h2>
            </div>

            <p className="text-white-50 md:text-xl relative z-10 max-w-xl">
              Turning raw footage into engaging visual stories
              through creative editing, storytelling and impactful designs.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                text="Explore My Work"
                className="md:w-64 md:h-16 w-52 h-12"
                id="video-work"
              />

              <a
                href="#contact"
                className="flex items-center justify-center border border-white/40 rounded-full px-7 py-3 text-white hover:bg-white hover:text-black transition-all duration-300"
              >
                Let's Collaborate
              </a>
            </div>
          </div>
        </header>

        {show3D && (
          <figure>
            <div className="hero-3d-layout">
              <Suspense fallback={null}>
                <HeroExperience />
              </Suspense>
            </div>
          </figure>
        )}
      </div>
    </section>
  );
};

export default Hero;

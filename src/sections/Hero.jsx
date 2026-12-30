import { useEffect, useState, lazy, Suspense } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

import Button from "../components/Button";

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
        ease: "power2.out",
      }
    );

    gsap.fromTo(
      ".hero-content",
      { y: 25, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.5,
        ease: "power2.out",
      }
    );
  });

  return (
    <section
      id="hero"
      className="relative overflow-hidden min-h-screen bg-[#080808]"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/bg.png"
          alt=""
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Animated background lights */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">

        <div
          className="absolute -top-32 -left-32 w-96 h-96 rounded-full
          bg-purple-600/20 blur-[120px] animate-pulse"
        />

        <div
          className="absolute top-1/3 -right-32 w-80 h-80 rounded-full
          bg-blue-500/20 blur-[110px] animate-pulse"
          style={{
            animationDelay: "1s",
            animationDuration: "5s",
          }}
        />

        <div
          className="absolute -bottom-40 left-1/4 w-96 h-96 rounded-full
          bg-violet-500/15 blur-[120px] animate-pulse"
          style={{
            animationDelay: "2s",
            animationDuration: "6s",
          }}
        />

        {/* Audio waveform */}
        <div className="absolute bottom-12 left-0 right-0 flex items-center justify-center gap-[5px] opacity-20">
          {Array.from({ length: 45 }).map((_, i) => (
            <div
              key={i}
              className="w-[3px] rounded-full bg-purple-400 animate-pulse"
              style={{
                height: `${12 + Math.sin(i * 0.6) * 20}px`,
                animationDelay: `${i * 0.06}s`,
                animationDuration: `${1.5 + (i % 4) * 0.5}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Hero layout */}
      <div className="hero-layout relative z-10">

        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">

          <div className="flex flex-col gap-5 md:gap-7">

            <div className="hero-text">
              <h1>I EDIT.</h1>
              <h1>I CREATE.</h1>
              <h1>I TELL STORIES.</h1>

              <h2 className="text-white-50 text-xl md:text-2xl mt-4 md:mt-5">
                Video Editor & Thumbnail Designer
              </h2>
            </div>

            <div className="hero-content">

              <p className="text-white-50 text-sm md:text-xl relative z-10 max-w-xl leading-relaxed">
                Turning raw footage into engaging visual stories
                through creative editing, storytelling and impactful designs.
              </p>

              {/* Sleek original-style buttons */}
              <div className="flex flex-wrap items-center gap-3 mt-5">

                <Button
                  text="Explore My Work"
                  className="md:w-64 md:h-16 w-52 h-12"
                  id="video-work"
                />

                <a
                  href="#contact"
                  className="flex items-center justify-center border border-white/40 rounded-full px-6 py-3 text-sm md:text-base text-white hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap"
                >
                  Let's Collaborate
                </a>

              </div>

            </div>
          </div>
        </header>

        {/* Desktop 3D component */}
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

import { useState } from "react";
import TitleHeader from "../components/TitleHeader";

const testimonials = [
  {
    name: "Alex Morgan",
    role: "Content Creator",
    country: "United States",
    flag: "🇺🇸",
    review:
      "The editing style, pacing and attention to detail made the entire video feel much more engaging. Really loved the creative direction!",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Rahul Sharma",
    role: "YouTube Creator",
    country: "India",
    flag: "🇮🇳",
    review:
      "The final edit had exactly the energy I was looking for. Smooth transitions, great music selection and a polished overall look.",
    image: "https://i.pravatar.cc/150?img=11",
  },
  {
    name: "Daniel Carter",
    role: "Entrepreneur",
    country: "United Kingdom",
    flag: "🇬🇧",
    review:
      "I really appreciate the storytelling approach. The video feels professional, engaging and much more refined.",
    image: "https://i.pravatar.cc/150?img=13",
  },
  {
    name: "Priya Mehta",
    role: "Lifestyle Creator",
    country: "India",
    flag: "🇮🇳",
    review:
      "The thumbnail design looks clean and eye-catching. The visual composition and typography really make the content stand out.",
    image: "https://i.pravatar.cc/150?img=47",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const testimonial = testimonials[activeIndex];

  return (
    <section
      id="testimonials"
      className="w-full px-5 md:px-10 lg:px-16 py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto">

        <TitleHeader
          title="Words That Matter."
          sub="  CLIENT EXPERIENCES"
        />

        <div className="relative mt-16">

          <div
            key={activeIndex}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#151515] p-8 md:p-14 min-h-[390px] animate-[fadeIn_0.5s_ease]"
          >

            <div className="absolute top-4 right-8 text-[120px] md:text-[180px] font-serif text-lime-400/10 leading-none select-none">
              "
            </div>

            <div className="relative z-10 flex flex-col justify-between min-h-[290px]">

              <div>

                <span className="text-lime-400 text-[10px] font-mono tracking-[0.25em] mb-6 block">
                  SAMPLE FEEDBACK
                </span>

                <div className="flex gap-1 text-lime-400 text-xl mb-8">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star}>★</span>
                  ))}
                </div>

                <p className="text-white text-xl md:text-3xl leading-relaxed font-medium max-w-4xl">
                  "{testimonial.review}"
                </p>

              </div>

              <div className="flex items-center justify-between gap-5 mt-12 pt-8 border-t border-white/10">

                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-full overflow-hidden border border-lime-400/30 bg-white/5 flex-shrink-0">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div>
                    <h3 className="text-white font-semibold text-lg">
                      {testimonial.name}
                    </h3>

                    <p className="text-white/40 text-sm">
                      {testimonial.role}
                    </p>

                    <p className="text-white/40 text-xs mt-1">
                      {testimonial.flag} {testimonial.country}
                    </p>
                  </div>

                </div>

                <span className="hidden md:block text-lime-400/50 font-mono text-sm tracking-widest">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(testimonials.length).padStart(2, "0")}
                </span>

              </div>

            </div>
          </div>

          <div className="flex items-center justify-between mt-8">

            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-10 bg-lime-400"
                      : "w-2 bg-white/20 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="w-12 h-12 rounded-full border border-white/15 text-white hover:bg-lime-400 hover:text-black hover:border-lime-400 transition-all duration-300"
              >
                ←
              </button>

              <button
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="w-12 h-12 rounded-full border border-white/15 text-white hover:bg-lime-400 hover:text-black hover:border-lime-400 transition-all duration-300"
              >
                →
              </button>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
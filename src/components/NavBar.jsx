import { useState, useEffect } from "react";

const navLinks = [
  { name: "Home", link: "#hero" },
  { name: "Showreel", link: "#video-work" },
  { name: "Thumbnails", link: "#thumbnails" },
  { name: "About", link: "#about" },
];

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        <a href="#hero" className="logo flex items-center gap-2">
          <span className="text-2xl font-bold tracking-tighter">
            ASHISH<span className="text-lime-400">®</span>
          </span>
        </a>

        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }, index) => (
              <li key={name} className="group">
                <a href={link}>
                  <span className="flex items-center gap-2">
                    <span className="text-[10px] text-lime-400 opacity-0 group-hover:opacity-100 transition-opacity">
                      0{index + 1}
                    </span>
                    {name}
                  </span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#contact" className="contact-btn group">
          <div className="inner">
            <span className="flex items-center gap-2">
              Let's Create
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </span>
          </div>
        </a>
      </div>
    </header>
  );
};

export default NavBar;
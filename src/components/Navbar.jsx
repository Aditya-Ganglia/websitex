import { useState, useEffect } from "react";

const sections = ["home", "products", "benefits", "experience", "contact"];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // Filter only visible sections
        const visibleSections = entries.filter(
          (entry) => entry.isIntersecting
        );

        if (visibleSections.length === 0) return;

        // Pick the section with the MOST visibility
        const mostVisible = visibleSections.reduce((prev, curr) =>
          curr.intersectionRatio > prev.intersectionRatio ? curr : prev
        );

        setActive(mostVisible.target.id);
      },
      {
        threshold: [0.25, 0.5, 0.75],
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-10 py-6 flex justify-between items-center text-white bg-transparent">

      {/* LOGO */}
      <div className="text-xl font-semibold tracking-wide">
        WEBSITEX
      </div>

      {/* DESKTOP NAV */}
      <div className="hidden md:flex gap-10 tracking-wide">
        {sections.map((tab) => (
          <a
            key={tab}
            href={`#${tab}`}
            className={`relative text-lg font-medium transition-all duration-300 group
              ${active === tab ? "scale-110" : "hover:scale-110"}
            `}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}

            <span
              className={`absolute left-0 -bottom-1 h-[2px] bg-white transition-all duration-300
                ${active === tab ? "w-full" : "w-0 group-hover:w-full"}
              `}
            />
          </a>
        ))}
      </div>

      {/* MOBILE HAMBURGER */}
      <button
        className="md:hidden text-2xl z-50"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? "✕" : "☰"}
      </button>

      {/* MOBILE CURTAIN MENU */}
      <div
        className={`
          absolute top-full left-0 right-0
          bg-white/10 backdrop-blur-md
          overflow-hidden transition-all duration-500 ease-in-out
          ${open ? "max-h-96" : "max-h-0"}
        `}
      >
        <div className="flex flex-col gap-6 px-6 py-4 text-lg font-medium text-white">
          {sections.map((tab) => (
            <a
              key={tab}
              href={`#${tab}`}
              onClick={() => setOpen(false)}
              className="transition hover:opacity-70"
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </a>
          ))}
        </div>
      </div>

      {/* MOBILE SECTION LABEL */}
      <div
        className="
          md:hidden
          fixed top-[84px] right-6
          px-3 py-1
          bg-black/40 backdrop-blur-sm
          text-white text-sm tracking-wide
          rounded-md
          pointer-events-none
          transition-all duration-300
        "
      >
        {active.charAt(0).toUpperCase() + active.slice(1)}
      </div>

    </nav>
  );
}

export default Navbar;

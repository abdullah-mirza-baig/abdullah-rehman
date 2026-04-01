import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false); // sticky state (desktop-only)
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  // update isDesktop on resize
  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // scroll handler: only toggle sticky when on desktop (md+)
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth >= 768) {
        setIsSticky(window.scrollY > 80);
      } else {
        // never sticky on mobile
        setIsSticky(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    // run once to set initial
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-5 left-1/2 transform -translate-x-1/2 transition-all duration-300
          flex items-center px-2 py-2 rounded-full shadow-lg z-50 backdrop-blur-md
          ${isDesktop ? (isSticky ? "w-[220px] bg-[#000]/90 pr-10" : "w-[92%] md:w-[32%] bg-[#000]") : "w-[85%] bg-[#000]"}
        `}
      >
        {/* Left: Profile */}
        <div className="flex items-center flex-shrink-0">
          <img
            src="/assets/images/pp.jpeg"
            alt="Profile"
            className="w-10 h-10 rounded-full object-cover object-center"
          />
        </div>

        {/* Desktop center nav (only shown on md and when NOT sticky) */}
        {isDesktop && !isSticky && (
          <nav className="hidden md:flex flex-1 justify-center gap-8 text-[17px] text-white mx-auto">
            <a href="#home" className="hover:text-[#3E7B44] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#3E7B44] transition-colors">
              About
            </a>
            <a href="#projects" className="hover:text-[#3E7B44] transition-colors">
              Projects
            </a>
          </nav>
        )}

        {/* Desktop right: Contact button (shown on md when NOT sticky)
            Desktop sticky: show available text on the right of the profile (handled below) */}
        {isDesktop && !isSticky && (
          <div className="hidden md:block ml-auto">
            <a
              href="#contact"
              className="px-6 py-2 bg-white text-black rounded-full font-light text-[16px] hover:bg-[#3E7B44] hover:text-white transition-all"
            >
              Contact
            </a>
          </div>
        )}

        {/* DESKTOP sticky available: (when sticky on desktop)
            Show Available text to the right (no nav, no button) */}
        {isDesktop && isSticky && (
          <div className="hidden md:flex ml-auto items-center">
            <a
              href="#contact"
              className="text-[15px] font-normal text-white hover:text-[#3E7B44] whitespace-nowrap transition-colors"
            >
              Available for work
            </a>
          </div>
        )}

        {/* MOBILE bar (always visible on mobile): profile - Available centered - hamburger */}
        {!isDesktop && (
          <div className="flex items-center w-full justify-between ml-3">
            {/* Left profile already rendered above; center Available (force centered) */}
            <div className="flex-1 flex justify-center">
              <a
                href="#contact"
                className="text-[15px] font-normal text-white hover:text-[#3E7B44] whitespace-nowrap"
              >
                Available for work
              </a>
            </div>

            {/* Hamburger */}
            <div className="flex-shrink-0 ml-2">
              <button
                onClick={() => setMenuOpen((s) => !s)}
                className="text-white p-2 focus:outline-none"
                aria-label="Toggle menu"
              >
                {menuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu (framer-motion slide) */}
      <AnimatePresence>
        {menuOpen && !isDesktop && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed top-[80px] left-0 w-full flex justify-center z-40"
          >
            <div className="w-[84%] bg-[#000]/95 backdrop-blur-md rounded-2xl shadow-lg py-5 flex flex-col items-center gap-4 text-white">
              <a href="#home" onClick={() => setMenuOpen(false)} className="text-[18px] hover:text-[#3E7B44]">
                Home
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)} className="text-[18px] hover:text-[#3E7B44]">
                About
              </a>
              <a href="#projects" onClick={() => setMenuOpen(false)} className="text-[18px] hover:text-[#3E7B44]">
                Projects
              </a>

              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-8 py-2 bg-white text-black rounded-full font-light text-[16px] hover:bg-[#3E7B44] hover:text-white transition-all"
              >
                Contact
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;

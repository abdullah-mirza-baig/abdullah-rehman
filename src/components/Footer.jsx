import React, { useEffect, useRef } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaGithub } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    gsap.from(footerRef.current, {
  y: 100,
  opacity: 0,
  duration: 1,
  force3D: false,
  scrollTrigger: {
    trigger: footerRef.current,
    start: "top bottom",
    toggleActions: "play none none reverse",
  },
});

  }, []);

  return (
    <footer ref={footerRef} className="bg-[#3e7b44] text-[#303030] py-12 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left mb-10">
          {/* Email */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Email</h3>
            <p className="text-sm">abdullahrehman38@gmail.com</p>
          </div>

          {/* Call Today */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Call Today</h3>
            <p className="text-sm">+92 302 2245876</p>
          </div>

          {/* Socials */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Socials</h3>
            <div className="flex justify-center md:justify-start gap-4">
              <a
                href="https://www.facebook.com/abdullahmirzabaig2000"
                target="_blank"
                className="hover:text-black transition"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="https://www.instagram.com/abdullah_mirza_baig_/"
                target="_blank"
                className="hover:text-black transition"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="https://www.linkedin.com/in/abdullahmirzabaig/"
                target="_blank"
                className="hover:text-black transition"
              >
                <FaLinkedinIn size={18} />
              </a>
              <a
                href="https://github.com/abdullah-mirza-baig"
                target="_blank"
                className="hover:text-black transition"
              >
                <FaGithub size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/30 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© Copyright 2025. All Rights Reserved by Abdullah</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

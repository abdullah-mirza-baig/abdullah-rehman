import React, { useRef, useEffect } from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { number: 2, label: "Years of Experience" },
  { number: 15, label: "Completed Projects" },
  { number: 10, label: "Clients Worldwide", suffix: "+" },
];

const About = () => {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const numberRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // LEFT SECTION animation
      gsap.from(leftRef.current, {
        x: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        force3D: false,
        willChange: "auto",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // RIGHT IMAGE animation
      gsap.from(rightRef.current, {
        x: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        force3D: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      // COUNTER animation (runs when in view)
      numberRefs.current.forEach((el) => {
        const target = parseInt(el.dataset.value);
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: "power1.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true, // only animate once
            },
            snap: { innerText: 1 },
            onUpdate: function () {
              el.innerText = Math.floor(el.innerText);
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen flex flex-col md:flex-row items-center justify-between p-8 max-w-6xl mx-auto py-8 text-white"
    >
      {/* LEFT CONTENT */}
      <div ref={leftRef} className="md:w-[60%] space-y-6 md:pr-10">
        <h2 className="text-4xl md:text-5xl font-bold text-[#3E7B44]">
          About Me
        </h2>
        <p className="text-gray-300 leading-relaxed text-[17px]">
          I'm a passionate{" "}
          <span className="text-[#3E7B44]">MERN Stack Developer</span> who loves
          turning ideas into high-quality web experiences.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-6">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item text-left">
              <h3
                ref={(el) => (numberRefs.current[i] = el)}
                data-value={stat.number}
                className="text-5xl font-bold text-[#3E7B44] mb-2"
              >
                0
              </h3>
              <p className="text-gray-400 text-sm uppercase tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="mt-8 space-y-2">
          <p>
            <span className="font-semibold text-white">Call Today:</span>{" "}
            <a href="tel:+923022245876" className="text-[#3E7B44]">
              +92 302 2245876
            </a>
          </p>
          <p>
            <span className="font-semibold text-white">Email:</span>{" "}
            <a
              href="mailto:abdullahrehman38@gmail.com"
              className="text-[#3E7B44]"
            >
              abdullahrehman38@gmail.com
            </a>
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-4 mt-6">
          <SocialLink
            href="https://www.facebook.com/abdullahmirzabaig2000"
            icon={<FaFacebookF />}
          />
          <SocialLink
            href="https://www.linkedin.com/in/abdullahmirzabaig/"
            icon={<FaLinkedinIn />}
          />
          <SocialLink
            href="https://github.com/abdullah-mirza-baig"
            icon={<FaGithub />}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={() => {
              document.querySelector("#contact")?.scrollIntoView({
                behavior: "smooth",
              });
            }}
            className="px-8 py-3 bg-[#3E7B44] text-white rounded-full text-lg hover:bg-white hover:text-black transition-all duration-300"
          >
            Hire Me
          </button>
          <a
            href="/assets/Abdullah_Rehman.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-white text-black rounded-full text-lg font-medium hover:bg-[#3E7B44] hover:text-white transition-all duration-300"
          >
            Resume
          </a>
        </div>
      </div>

      {/* RIGHT SIDE IMAGE */}
      <div
        ref={rightRef}
        className="md:w-[40%] mt-10 md:mt-0 flex justify-center md:justify-end"
      >
        <img
          src="/assets/images/pp2.png"
          alt="Profile"
          className="w-[250px] md:w-[320px] lg:w-[380px] rounded-[30px] shadow-[0_0_50px_rgba(62,123,68,0.3)] object-cover"
        />
      </div>
    </section>
  );
};

// Social Button
const SocialLink = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="p-3 rounded-full bg-[#1a1a1a] hover:bg-[#3E7B44] transition-all duration-300"
  >
    {icon}
  </a>
);

export default About;

import React, { useRef, useEffect } from "react";
import { FaHand } from "react-icons/fa6";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const sectionRef = useRef(null);
  const leftRef = useRef(null);
  const imgRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%", // when the section enters viewport
          end: "bottom 50%",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(leftRef.current, {
        x: -100,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        force3D: false,
      })
        .from(
          imgRef.current,
          {
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            force3D: false,
          },
          "-=0.4" // overlap slightly
        )
        .from(
          rightRef.current,
          {
            x: 100,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            force3D: false,
          },
          "-=0.3"
        );
    }, sectionRef);

    return () => ctx.revert(); // cleanup on unmount
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="w-full min-h-screen flex items-center justify-center text-white px-6 md:px-16 pt-20 md:pt-0"
    >
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left: Name + WEB */}
        <div ref={leftRef} className="flex-1 text-center md:text-right font-oswald order-1">
          <h1 className="text-3xl md:text-3xl font-medium mb-2 uppercase">
            ABDULLAH REHMAN
          </h1>
          <span
            className="block text-6xl md:pr-[32px] md:text-[116px] font-bold tracking-tight text-white uppercase"
            style={{
              transform: "scaleY(1.1)",
              display: "inline-block",
            }}
          >
            WEB
          </span>
        </div>

        {/* Middle: Profile Image */}
        <div ref={imgRef} className="relative flex justify-center order-2">
          <div className="rounded-2xl p-3">
            <img
              src="/assets/images/pp.jpeg"
              alt="Profile"
              className="w-48 h-60 md:w-80 md:h-[28rem] rounded-xl object-cover object-center shadow-lg"
            />
          </div>

          {/* Green Circle Hand */}
          <div className="absolute bottom-[-15px] -left-[25px] md:bottom-[-25px] md:-left-[45px] w-16 h-16 md:w-24 md:h-24 bg-[#D0FF71] rounded-full flex items-center justify-center shadow-lg">
            <motion.span
              initial={{ rotate: 0 }}
              animate={{ rotate: [0, -15, 10, -10, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-[#2b2c34] text-xl md:text-2xl font-bold"
            >
              <FaHand />
            </motion.span>
          </div>
        </div>

        {/* Right: DEVELOPER + Description */}
        <div ref={rightRef} className="flex-1 text-center md:text-left font-oswald order-3">
          <span
            className="block text-6xl md:text-[116px] md:mt-[175px] font-bold text-white mb-4 tracking-[-3px] uppercase"
            style={{
              transform: "scaleY(1.1)",
              display: "inline-block",
            }}
          >
            DEVELOPER
          </span>
          <p className="text-gray-200 md:text-right md:pr-[20px] text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
            I’m a MERN stack developer passionate about building modern,
            animated, and interactive web applications. My focus is on clean
            design, smooth animations, and scalable code.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

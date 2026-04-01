import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const containerRef = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating Orbs Background Animation
      gsap.to(".orb", {
        y: "+=30",
        x: "+=20",
        repeat: -1,
        yoyo: true,
        duration: 5,
        ease: "sine.inOut",
        stagger: { each: 0.6, from: "random" },
      });

      // Section Entrance Animations
      gsap.fromTo(
        ".contact-image",
        { opacity: 0, x: -80 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        formRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={containerRef}
      className="relative w-full py-20 px-6 md:px-12 text-white overflow-hidden"
    >
      {/* ✨ Floating Glowing Background Orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="orb absolute top-10 left-20 w-32 h-32 bg-[#3E7B44]/20 blur-3xl rounded-full" />
        <div className="orb absolute bottom-20 right-32 w-40 h-40 bg-green-500/20 blur-3xl rounded-full" />
        <div className="orb absolute top-1/2 left-1/3 w-24 h-24 bg-white/10 blur-2xl rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE → Image same as Hero */}
        <div className="flex justify-center">
          <div className="contact-image rounded-2xl p-3">
            <img
              src="/assets/images/pp.jpeg"
              alt="Contact"
              className="w-56 h-72 md:w-80 md:h-[500px] rounded-xl object-cover object-center shadow-[0_0_50px_rgba(62,123,68,0.4)]"
            />
          </div>
        </div>

        {/* RIGHT SIDE → Contact Form */}
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let’s Work Together
          </h2>
          <p className="text-lg text-gray-400 mb-8">
            Have a project in mind or just want to say hello? Fill out the form
            and I’ll get back to you soon.
          </p>

          <form ref={formRef} className="space-y-6">
            {/* Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 rounded-full bg-white text-[#3e7b44] font-bold border border-gray-700 
                focus:outline-none focus:border-[#3e7b44] focus:shadow-[0_0_10px_#3E7B44] transition-all duration-300"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 rounded-full bg-white text-[#3e7b44] font-bold border border-gray-700 
                focus:outline-none focus:border-[#3e7b44] focus:shadow-[0_0_10px_#3E7B44] transition-all duration-300"
              />
            </div>

            {/* Service Needed */}
            <div>
              <input
                type="text"
                placeholder="Service Needed"
                className="w-full px-4 py-3 rounded-full bg-white text-[#3e7b44] font-bold border border-gray-700 
                focus:outline-none focus:border-[#3e7b44] focus:shadow-[0_0_10px_#3E7B44] transition-all duration-300"
              />
            </div>

            {/* Message */}
            <div>
              <textarea
                placeholder="What can I help you with?"
                rows="5"
                className="w-full px-4 py-3 rounded-2xl bg-white text-[#3e7b44] font-bold border border-gray-700 
                focus:outline-none focus:border-[#3e7b44] focus:shadow-[0_0_10px_#3E7B44] transition-all duration-300"
              ></textarea>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="relative overflow-hidden px-8 py-3 rounded-full bg-white text-black font-semibold transition-all duration-500 
              hover:text-white group"
            >
              <span className="relative z-10">Send Message</span>
              <span className="absolute inset-0 bg-[#3E7B44] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

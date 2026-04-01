import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaReact, FaNodeJs, FaGithub, FaDocker
} from "react-icons/fa";
import {
  SiMongodb, SiExpress, SiTailwindcss,
  SiTypescript, SiNextdotjs, SiFirebase,
  SiRedux, SiPostman, SiVercel
} from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  {
    title: "Frontend Development",
    description:
      "I craft clean, responsive, and visually engaging UIs using React.js, TailwindCSS, and MUI. I also integrate GSAP and Framer Motion to create smooth animations and interactive user experiences that feel alive and dynamic.",
  },
  {
    title: "Backend Development",
    description:
      "I build secure and scalable APIs using Node.js, Express, and MongoDB, focusing on clean architecture, role-based access, and efficient data handling.",
  },
  {
    title: "Fullstack Projects",
    description:
      "I develop complete MERN stack applications from scratch — including authentication, dashboards, and real-time systems — such as my Restaurant POS and Carro Rental apps.",
  },
  {
    title: "Deployment & Hosting",
    description:
      "I deploy and maintain projects using Vercel, Railway, and Render. From environment configuration to connecting backend and frontend — I ensure smooth, production-ready setups.",
  },
];

const techStacks = [
  { icon: <FaReact className="text-cyan-400 text-5xl" />, name: "React" },
  { icon: <FaNodeJs className="text-green-500 text-5xl" />, name: "Node.js" },
  { icon: <SiMongodb className="text-emerald-500 text-5xl" />, name: "MongoDB" },
  { icon: <SiExpress className="text-gray-400 text-5xl" />, name: "Express" },
  { icon: <SiTailwindcss className="text-sky-400 text-5xl" />, name: "TailwindCSS" },
  { icon: <FaGithub className="text-gray-200 text-5xl" />, name: "GitHub" },
  { icon: <SiTypescript className="text-blue-400 text-5xl" />, name: "TypeScript" },
  { icon: <SiNextdotjs className="text-white text-5xl" />, name: "Next.js" },
  { icon: <SiFirebase className="text-yellow-400 text-5xl" />, name: "Firebase" },
  { icon: <FaDocker className="text-blue-500 text-5xl" />, name: "Docker" },
  { icon: <SiRedux className="text-purple-500 text-5xl" />, name: "Redux" },
  { icon: <SiPostman className="text-orange-500 text-5xl" />, name: "Postman" },
  { icon: <SiVercel className="text-white text-5xl" />, name: "Vercel" },
];

const Skills = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionRef = useRef(null);
  const skillCardsRef = useRef([]);
  const iconsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading and paragraph
      gsap.from(".skills-heading", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        force3D: false,
        scrollTrigger: {
          trigger: ".skills-heading",
          start: "top 85%",
        },
      });

      // Animate each skill card
      gsap.from(skillCardsRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        force3D: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // Animate icons (right side)
      gsap.from(iconsRef.current, {
        scale: 0.7,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "back.out(1.7)",
        force3D: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="w-full py-8 px-6 md:px-12 text-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-[100px]">
        {/* LEFT SIDE */}
        <div className="flex-1">
          <h2 className="skills-heading text-3xl md:text-5xl font-bold mb-6">
            What I can do for you
          </h2>
          <p className="skills-heading text-lg text-gray-400 mb-8">
            I help businesses and startups build modern web apps, scalable backends,
            and clean user experiences.
          </p>

          {/* Dropdown Skills */}
          <div className="space-y-4">
            {skills.map((skill, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  ref={(el) => (skillCardsRef.current[index] = el)}
                  className="border border-gray-700 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex justify-between items-center px-4 py-3 font-medium text-left"
                  >
                    {skill.title}
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.4,
                          ease: [0.25, 0.1, 0.25, 1],
                        }}
                      >
                        <div className="px-4 pb-3 text-gray-400 text-sm">
                          {skill.description}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT SIDE → Tech Stacks */}
        <div className="flex flex-wrap gap-8 justify-center md:justify-start flex-1">
          {techStacks.map((tech, idx) => (
            <div
              key={idx}
              ref={(el) => (iconsRef.current[idx] = el)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                {tech.icon}
              </div>
              <span className="mt-2 text-sm text-gray-400 group-hover:text-white transition">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

import { useEffect, useRef } from "react";
import { FaGithub } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Carro Rental App",
    description:
      "Carro Rental is a full-featured MERN-based car rental platform where customers can browse, book, and rent cars online. Showroom owners can list their vehicles, manage bookings, and track rental history. It emphasizes secure authentication and smooth booking experiences.",
    image: "/assets/images/p1.png",
    liveLink: "https://carrorental.vercel.app/",
    showGithub: false,
  },
  {
    title: "Doodlelist",
    description:
      "Doodlelist is a modern and interactive Todo app built with React. It allows users to add, edit, delete, and drag-and-drop tasks for easy organization. Registered users can also share tasks with others using their email, making collaboration effortless.",
    image: "/assets/images/t2.png",
    liveLink: "https://doodlelist.vercel.app/",
    github: "https://github.com/abdullah-mirza-baig/todo-app",
    showGithub: true,
  },
  {
    title: "Hot N Chilli POS App",
    description:
      "Hot N Chilli is a feature-rich POS system built with React, designed for restaurants with Admin and Waiter panels. Waiters can place dine-in orders and track their pending and accepted orders, while Admins can manage menus, accept or edit orders, print receipts, and download complete order history as CSV files to analyze sales and performance.",
    image: "/assets/images/r1.png",
    liveLink: "https://hotnchilli-frontend.vercel.app/",
    showGithub: false,
  },
];

export default function FeaturedProjects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const sections = gsap.utils.toArray(".project-card");

    sections.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%", // animation starts when 80% of viewport reached
            toggleActions: "play none none reverse",
          },
          delay: i * 0.2, // little stagger between each card
        }
      );
    });
  }, []);

  return (
    <section ref={sectionRef} id="projects" className="py-16 text-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Featured Projects
        </h2>
        <p className="text-gray-400 mb-12">
          Here are some of my highlighted works. Click to view live projects or
          check code on GitHub.
        </p>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="project-card relative group rounded-xl overflow-hidden shadow-lg 
              h-[400px] sm:h-[500px] md:h-[700px]"
            >
              {/* Project Image */}
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full h-full"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition duration-500"
                />

                {/* Title */}
                <div className="absolute top-4 left-4 right-4 text-left">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold bg-black/90 px-4 py-3 rounded-2xl inline-block">
                    {project.title}
                  </h3>
                </div>

                {/* Hover Description */}
                <div className="absolute inset-0 bg-black/80 flex items-center justify-center text-center px-4 opacity-0 group-hover:opacity-100 transition duration-500">
                  <p className="text-gray-200 text-base sm:text-lg">
                    {project.description}
                  </p>
                </div>
              </a>

              {/* Conditional GitHub Icon */}
              {project.showGithub && (
                <div className="absolute bottom-4 right-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black p-3 rounded-full hover:text-[#3e7b44] transition"
                  >
                    <FaGithub size={40} />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

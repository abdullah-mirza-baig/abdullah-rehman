import { useState, useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    question: "What technologies do you use?",
    answer:
      "I mainly work with the MERN stack (MongoDB, Express, React, Node.js) and TailwindCSS for styling.",
  },
  {
    question: "Do you offer freelance services?",
    answer:
      "Yes, I take on freelance projects ranging from small business websites to full-stack applications.",
  },
  {
    question: "Can you help with deployment?",
    answer:
      "Absolutely! I can deploy apps on Vercel, Netlify, or set up a Node server with MongoDB Atlas.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes, I provide maintenance, updates, and feature additions for projects after launch.",
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqRefs = useRef([]);

  useEffect(() => {
    gsap.fromTo(
      faqRefs.current,
      { opacity: 0, x: 80 },
      {
        opacity: 1,
        x: 0,
        duration: 1.2,
        ease: "power3.out",
        stagger: 0.25,
        scrollTrigger: {
          trigger: "#faq-section",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section id="faq-section" className="w-full py-16 px-6 md:px-12 text-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
        {/* LEFT SIDE */}
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-400">
            Here are some common questions people ask me about my work,
            tech stack, and freelance services.
          </p>
        </div>

        {/* RIGHT SIDE → Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                ref={(el) => (faqRefs.current[index] = el)}
                className="border border-gray-700 rounded-lg overflow-hidden bg-black/20 backdrop-blur-sm"
              >
                <button
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="w-full flex justify-between items-center px-4 py-3 font-medium text-left"
                >
                  {faq.question}
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                {/* Smooth Animation */}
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
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

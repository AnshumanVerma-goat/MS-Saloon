import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import BookingModal from "@/components/BookingModal";

const sections = ["services", "gallery", "about", "contact"];

const Header = () => {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const handleScroll = () => {
      let current = "";
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 80 && rect.bottom > 80) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 px-6 py-4"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        {/* Logo */}
        <a href="/" className="group">
          <span className="text-display text-xl text-cream transition-colors duration-300 group-hover:text-primary">
            MS<span className="text-display-italic text-primary">.</span>
          </span>
        </a>

        {/* Navigation */}
        <nav className="hidden items-center gap-8 sm:flex">
          {sections.map((section) => (
            <button
              key={section}
              type="button"
              onClick={() => scrollToSection(section)}
              className={`relative font-body text-xs uppercase tracking-[0.2em] transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full focus:outline-none ${activeSection === section ? "text-primary" : "text-cream-muted hover:text-cream"}`}
              aria-current={activeSection === section ? "page" : undefined}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </nav>
        <BookingModal
          trigger={
            <button
              type="button"
              className="font-body text-xs uppercase tracking-[0.2em] text-primary transition-colors duration-300 hover:text-gold-light focus:outline-none"
            >
              Book Now
            </button>
          }
        />
      </div>

      {/* Backdrop blur on scroll - subtle gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm" />
    </motion.header>
  );
};

export default Header;

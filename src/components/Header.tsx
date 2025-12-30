import { motion } from "framer-motion";

const Header = () => {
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
          {["Services", "Gallery", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="relative font-body text-xs uppercase tracking-[0.2em] text-cream-muted transition-colors duration-300 hover:text-cream after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#book"
          className="font-body text-xs uppercase tracking-[0.2em] text-primary transition-colors duration-300 hover:text-gold-light"
        >
          Book Now
        </a>
      </div>

      {/* Backdrop blur on scroll - subtle gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm" />
    </motion.header>
  );
};

export default Header;

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import heroImage from "@/assets/hero-barber.jpg";
import { Button } from "@/components/ui/button";
import BookingModal from "@/components/BookingModal";

const HeroScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax for background - moves slower
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  
  // Text animations
  const titleOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);
  const titleScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
  
  // CTA appears with delay
  const ctaOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const ctaY = useTransform(scrollYProgress, [0, 0.2], [0, 30]);

  return (
    <section 
      ref={containerRef}
      className="relative h-[150vh] overflow-hidden"
    >
      {/* Sticky container for the hero content */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background image with parallax */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={heroImage}
            alt="MS Salon premium barbershop interior"
            className="h-full w-full object-cover cinematic-image"
            loading="eager"
          />
          {/* Gradient overlays for depth */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/30" />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
          <motion.div
            style={{ opacity: titleOpacity, y: titleY, scale: titleScale }}
            className="text-center will-change-transform"
          >
            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-cream-muted"
            >
              Premium Grooming Experience
            </motion.p>
            
            {/* Main title */}
            <motion.h1
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-cream"
            >
              MS
              <span className="block text-display-italic text-primary">Salon</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-md font-body text-sm font-light leading-relaxed text-cream-muted"
            >
              Where tradition meets modern craftsmanship.
              <br />
              An experience curated for the distinguished gentleman.
            </motion.p>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            style={{ opacity: ctaOpacity, y: ctaY }}
            className="mt-12 will-change-transform"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <BookingModal
                trigger={<Button variant="hero" size="xl">Book Your Session</Button>}
              />
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            style={{ opacity: ctaOpacity }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex flex-col items-center gap-2"
            >
              <span className="text-xs uppercase tracking-[0.2em] text-cream-muted">Explore</span>
              <div className="h-12 w-px bg-gradient-to-b from-cream-muted/50 to-transparent" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroScene;

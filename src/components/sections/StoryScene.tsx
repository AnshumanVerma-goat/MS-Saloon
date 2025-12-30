import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const StoryScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Text animations - enter late, exit early (cinematic pacing)
  const textOpacity = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.1, 0.3, 0.7, 0.9], [60, 0, 0, -60]);
  
  // Line reveal animation
  const lineWidth = useTransform(scrollYProgress, [0.15, 0.35], ["0%", "100%"]);
  
  // Secondary text with delay
  const secondaryOpacity = useTransform(scrollYProgress, [0.2, 0.4, 0.65, 0.85], [0, 1, 1, 0]);
  const secondaryY = useTransform(scrollYProgress, [0.2, 0.4, 0.65, 0.85], [40, 0, 0, -40]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[150vh] overflow-hidden bg-background py-32"
    >
      <div className="sticky top-0 flex h-screen items-center justify-center px-6">
        <div className="max-w-3xl text-center">
          {/* Decorative accent */}
          <motion.div
            style={{ opacity: textOpacity }}
            className="mb-8 flex justify-center"
          >
            <div className="h-px w-12 bg-primary" />
          </motion.div>

          {/* Main headline */}
          <motion.h2
            style={{ opacity: textOpacity, y: textY }}
            className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream will-change-transform text-balance"
          >
            Crafted with
            <span className="block text-display-italic text-primary">Precision</span>
          </motion.h2>

          {/* Animated line */}
          <motion.div
            style={{ width: lineWidth }}
            className="mx-auto mt-8 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
          />

          {/* Description */}
          <motion.p
            style={{ opacity: secondaryOpacity, y: secondaryY }}
            className="mx-auto mt-10 max-w-xl font-body text-base font-light leading-relaxed text-cream-muted will-change-transform"
          >
            Every cut tells a story. Our master barbers blend time-honored 
            techniques with contemporary style, creating looks that transcend 
            the ordinary. This isn't just grooming—it's an art form.
          </motion.p>

          {/* Stats/highlights */}
          <motion.div
            style={{ opacity: secondaryOpacity }}
            className="mt-16 grid grid-cols-3 gap-8"
          >
            {[
              { number: "15+", label: "Years Experience" },
              { number: "10K", label: "Happy Clients" },
              { number: "50+", label: "Awards Won" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                style={{ 
                  y: useTransform(scrollYProgress, [0.25 + index * 0.05, 0.45 + index * 0.05], [30, 0])
                }}
                className="text-center"
              >
                <div className="text-display text-3xl sm:text-4xl text-primary">{stat.number}</div>
                <div className="mt-2 font-body text-xs uppercase tracking-[0.2em] text-cream-muted">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StoryScene;

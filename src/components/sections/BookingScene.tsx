import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import BookingModal from "@/components/BookingModal";

const BookingScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0.1, 0.3, 0.9, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0.1, 0.4], [0.95, 1]);
  const y = useTransform(scrollYProgress, [0.1, 0.4], [60, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-charcoal-deep py-32"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="h-full w-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--cream)) 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative flex min-h-[80vh] items-center justify-center px-6">
        <motion.div
          style={{ opacity, scale, y }}
          className="max-w-2xl text-center will-change-transform"
        >
          {/* Decorative element */}
          <motion.div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-primary" />
            </div>
          </motion.div>

          <h2 className="text-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream text-balance">
            Experience the
            <span className="block text-display-italic text-primary">Difference</span>
          </h2>

          <p className="mx-auto mt-8 max-w-md font-body text-base font-light leading-relaxed text-cream-muted">
            Step into a world where grooming becomes ritual. 
            Book your session and discover why our clients never look back.
          </p>

          {/* CTA */}
          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <BookingModal
              trigger={<Button variant="hero" size="xl">Book Appointment</Button>}
            />
            <Button variant="cinematic" size="xl">
              View Services
            </Button>
          </div>

          {/* Contact info */}
          <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {[
              { label: "Location", value: "123 Style Avenue" },
              { label: "Hours", value: "Tue-Sat 10am-8pm" },
              { label: "Contact", value: "(555) 123-4567" },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className="font-body text-xs uppercase tracking-[0.2em] text-cream-muted">
                  {item.label}
                </p>
                <p className="mt-2 font-body text-sm text-cream">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-0 left-0 right-0 border-t border-border/50 py-6">
        <div className="flex flex-col items-center justify-between gap-4 px-6 sm:flex-row">
          <p className="font-body text-xs text-cream-muted">
            © 2024 MS Salon. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Facebook", "Twitter"].map((social) => (
              <a
                key={social}
                href="#"
                className="font-body text-xs uppercase tracking-[0.15em] text-cream-muted transition-colors duration-300 hover:text-primary"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </section>
  );
};

export default BookingScene;

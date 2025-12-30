import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import serviceRazor from "@/assets/service-razor.jpg";
import serviceCut from "@/assets/service-cut.jpg";
import serviceBeard from "@/assets/service-beard.jpg";

const services = [
  {
    title: "Signature Cut",
    description: "A personalized haircut experience tailored to your unique style and face structure.",
    price: "$65",
    duration: "45 min",
    image: serviceCut,
  },
  {
    title: "Hot Towel Shave",
    description: "Traditional straight razor shave with hot towels and premium products.",
    price: "$45",
    duration: "30 min",
    image: serviceRazor,
  },
  {
    title: "Beard Sculpting",
    description: "Expert beard shaping and conditioning for the distinguished gentleman.",
    price: "$35",
    duration: "25 min",
    image: serviceBeard,
  },
];

const ServicesScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.15, 0.85, 0.95], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.15], [40, 0]);

  return (
    <section ref={containerRef} className="relative bg-charcoal py-24 sm:py-32">
      {/* Section header */}
      <motion.div
        style={{ opacity: titleOpacity, y: titleY }}
        className="mb-16 text-center px-6 will-change-transform"
      >
        <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-cream-muted">
          Our Expertise
        </p>
        <h2 className="text-display text-4xl sm:text-5xl md:text-6xl text-cream">
          Services
        </h2>
      </motion.div>

      {/* Services grid */}
      <div className="px-6">
        <div className="mx-auto max-w-6xl space-y-20 sm:space-y-32">
          {services.map((service, index) => (
            <ServiceCard 
              key={service.title} 
              service={service} 
              index={index}
              containerRef={containerRef}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface ServiceCardProps {
  service: typeof services[0];
  index: number;
  containerRef: React.RefObject<HTMLDivElement>;
}

const ServiceCard = ({ service, index, containerRef }: ServiceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Image parallax - floats independently
  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.05]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Text enters late
  const textOpacity = useTransform(scrollYProgress, [0.15, 0.35, 0.75, 0.95], [0, 1, 1, 0]);
  const textY = useTransform(scrollYProgress, [0.15, 0.35], [40, 0]);

  const isEven = index % 2 === 0;

  return (
    <div 
      ref={cardRef}
      className={`flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-16 ${
        isEven ? "" : "sm:flex-row-reverse"
      }`}
    >
      {/* Image */}
      <motion.div
        style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
        className="relative aspect-portrait w-full overflow-hidden rounded-sm sm:w-1/2 will-change-transform"
      >
        <img
          src={service.image}
          alt={service.title}
          className="h-full w-full object-cover cinematic-image"
          loading="lazy"
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="flex-1 space-y-6 will-change-transform"
      >
        <div>
          <h3 className="text-display text-3xl sm:text-4xl text-cream">
            {service.title}
          </h3>
          <p className="mt-4 font-body text-sm font-light leading-relaxed text-cream-muted">
            {service.description}
          </p>
        </div>

        <div className="flex items-center gap-8">
          <div>
            <span className="text-display text-2xl text-primary">{service.price}</span>
          </div>
          <div className="h-8 w-px bg-border" />
          <div>
            <span className="font-body text-xs uppercase tracking-[0.2em] text-cream-muted">
              {service.duration}
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ServicesScene;

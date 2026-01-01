import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import serviceRazor from "@/assets/service-razor.jpg";
import serviceCut from "@/assets/service-cut.jpg";
import serviceBeard from "@/assets/service-beard.jpg";
import heroImage from "@/assets/hero-barber.jpg";
import GalleryLightbox from "@/components/GalleryLightbox";

const galleryImages = [
  { src: serviceCut, alt: "Precision haircut" },
  { src: serviceRazor, alt: "Hot towel shave" },
  { src: heroImage, alt: "Salon interior" },
  { src: serviceBeard, alt: "Beard grooming" },
];

const GalleryScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.15, 0.9, 1], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.15], [40, 0]);

  // Horizontal scroll based on vertical scroll progress
  const x = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "-50%"]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[200vh] overflow-hidden bg-background py-32"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Section header */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="mb-12 text-center px-6 pt-16 will-change-transform"
        >
          <p className="mb-4 font-body text-xs uppercase tracking-[0.3em] text-cream-muted">
            The Craft
          </p>
          <h2 className="text-display text-4xl sm:text-5xl md:text-6xl text-cream">
            Gallery
          </h2>
        </motion.div>

        {/* Horizontal gallery */}
        <motion.div
          ref={scrollRef}
          style={{ x }}
          className="flex gap-6 px-6 will-change-transform"
        >
          {galleryImages.map((image, index) => (
            <div key={index} className="cursor-pointer" onClick={() => setLightboxIndex(index)}>
              <GalleryCard 
                image={image} 
                index={index}
                scrollYProgress={scrollYProgress}
              />
            </div>
          ))}
        </motion.div>
        {lightboxIndex !== null && (
          <GalleryLightbox images={galleryImages} triggerIndex={lightboxIndex} />
        )}
      </div>
    </section>
  );
};

interface GalleryCardProps {
  image: { src: string; alt: string };
  index: number;
  scrollYProgress: ReturnType<typeof useTransform<number, number>>;
}

const GalleryCard = ({ image, index, scrollYProgress }: GalleryCardProps) => {
  // Individual card animations - staggered drift effect
  const y = useTransform(
    scrollYProgress,
    [0.2, 0.8],
    [index % 2 === 0 ? 30 : -30, index % 2 === 0 ? -30 : 30]
  );
  
  const scale = useTransform(
    scrollYProgress,
    [0.1, 0.3, 0.7, 0.9],
    [0.9, 1, 1, 0.95]
  );
  
  const opacity = useTransform(
    scrollYProgress,
    [0.1 + index * 0.05, 0.25 + index * 0.05, 0.75, 0.9],
    [0, 1, 1, 0]
  );

  return (
    <motion.div
      style={{ y, scale, opacity }}
      className="relative aspect-[3/4] w-[280px] flex-shrink-0 overflow-hidden rounded-sm sm:w-[350px] will-change-transform"
    >
      <img
        src={image.src}
        alt={image.alt}
        className="h-full w-full object-cover cinematic-image"
        loading="lazy"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
      
      {/* Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <span className="font-body text-xs uppercase tracking-[0.2em] text-cream/80">
          {image.alt}
        </span>
      </div>
    </motion.div>
  );
};

export default GalleryScene;

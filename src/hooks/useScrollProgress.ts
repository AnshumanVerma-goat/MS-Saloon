import { useScroll, useTransform, MotionValue } from "framer-motion";
import { RefObject } from "react";

interface ScrollProgressOptions {
  target: RefObject<HTMLElement>;
  offset?: [string, string];
}

interface ScrollProgressReturn {
  scrollYProgress: MotionValue<number>;
  opacity: MotionValue<number>;
  scale: MotionValue<number>;
  y: MotionValue<number>;
}

export const useScrollProgress = ({
  target,
  offset = ["start end", "end start"],
}: ScrollProgressOptions): ScrollProgressReturn => {
  const { scrollYProgress } = useScroll({
    target,
    offset: offset as any,
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1.1, 1, 1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return { scrollYProgress, opacity, scale, y };
};

export const useParallax = (
  scrollYProgress: MotionValue<number>,
  speed: number = 0.5
): MotionValue<number> => {
  return useTransform(scrollYProgress, [0, 1], [0, speed * -200]);
};

export const useFadeIn = (
  scrollYProgress: MotionValue<number>,
  delay: number = 0
): { opacity: MotionValue<number>; y: MotionValue<number> } => {
  const start = 0.1 + delay;
  const end = 0.4 + delay;
  
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1]);
  const y = useTransform(scrollYProgress, [start, end], [40, 0]);

  return { opacity, y };
};

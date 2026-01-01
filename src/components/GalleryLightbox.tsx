import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

export default function GalleryLightbox({ images, triggerIndex }: { images: { src: string; alt: string }[]; triggerIndex: number }) {
  const [open, setOpen] = useState(true);
  const [index, setIndex] = useState(triggerIndex);

  const handlePrev = () => setIndex((i) => (i === 0 ? images.length - 1 : i - 1));
  const handleNext = () => setIndex((i) => (i === images.length - 1 ? 0 : i + 1));

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="bg-background text-cream border-none shadow-xl max-w-2xl flex flex-col items-center">
        <div className="relative w-full flex items-center justify-center">
          <img src={images[index].src} alt={images[index].alt} className="rounded-md w-full object-cover" />
          <button onClick={handlePrev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 text-cream p-2 rounded-full">&#8592;</button>
          <button onClick={handleNext} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 text-cream p-2 rounded-full">&#8594;</button>
        </div>
        <div className="mt-4 text-xs uppercase tracking-[0.2em] text-cream-muted">{images[index].alt}</div>
      </DialogContent>
    </Dialog>
  );
}

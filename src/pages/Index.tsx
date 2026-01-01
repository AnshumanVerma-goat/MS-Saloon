import Header from "@/components/Header";
import HeroScene from "@/components/sections/HeroScene";
import StoryScene from "@/components/sections/StoryScene";
import ServicesScene from "@/components/sections/ServicesScene";
import GalleryScene from "@/components/sections/GalleryScene";
import BookingScene from "@/components/sections/BookingScene";
import BookingModal from "@/components/BookingModal";

const Index = () => {
  return (
    <main className="relative bg-background">
      <Header />
      <section id="about"><HeroScene /></section>
      <section id="story"><StoryScene /></section>
      <section id="services"><ServicesScene /></section>
      <section id="gallery"><GalleryScene /></section>
      <section id="book"><BookingScene /></section>
      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden px-4 pb-4 pointer-events-none">
        <BookingModal
          trigger={
            <button className="w-full py-4 rounded-md bg-primary text-primary-foreground font-body text-base uppercase tracking-[0.2em] shadow-lg transition-all duration-300 active:scale-95 pointer-events-auto">
              Book Now
            </button>
          }
        />
      </div>
    </main>
  );
};

export default Index;

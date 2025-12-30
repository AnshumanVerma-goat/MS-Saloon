import Header from "@/components/Header";
import HeroScene from "@/components/sections/HeroScene";
import StoryScene from "@/components/sections/StoryScene";
import ServicesScene from "@/components/sections/ServicesScene";
import GalleryScene from "@/components/sections/GalleryScene";
import BookingScene from "@/components/sections/BookingScene";

const Index = () => {
  return (
    <main className="relative bg-background">
      <Header />
      <HeroScene />
      <StoryScene />
      <ServicesScene />
      <GalleryScene />
      <BookingScene />
    </main>
  );
};

export default Index;

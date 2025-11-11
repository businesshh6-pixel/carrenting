import { Button } from "@/components/ui/button";
import { ArrowDown, Mouse } from "lucide-react";

export function HeroSection() {
  const videoUrl = "https://res.cloudinary.com/dnbiwunkm/video/upload/v1762343213/Firefly_Create_a_realistic_3D_animation_of_a_futuristic_luxury_car_like_a_Tesla_Model_S_or_BMW_i8_ynfrkq.mp4";

  return (
    <section className="relative h-[100dvh] w-full flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute inset-0 w-full h-full bg-background z-0">
        <video
          src={videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 p-4 flex flex-col items-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-headline tracking-tighter text-shadow-lg animate-fade-in-down">
          Drive Your <span className="text-primary">Dream.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80 text-shadow animate-fade-in-up">
          Rent premium cars anytime, anywhere.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg transform transition-transform duration-300 hover:scale-105">
            Book Now
          </Button>
          <Button size="lg" variant="outline" className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground shadow-lg transform transition-transform duration-300 hover:scale-105">
            View Cars
          </Button>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <Mouse className="h-6 w-6" />
        <ArrowDown className="h-4 w-4" />
        <span className="sr-only">Scroll down</span>
      </div>
    </section>
  );
}

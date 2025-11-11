import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find(p => p.id === "about-parallax-bg");

  return (
    <section id="about" className="relative w-full py-20 md:py-32 bg-secondary">
      {aboutImage && (
        <Image
          src={aboutImage.imageUrl}
          alt={aboutImage.description}
          fill
          className="object-cover"
          data-ai-hint={aboutImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div className="container mx-auto px-4 md:px-6 relative text-center text-background">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">About DriveX</h2>
          <p className="mt-4 text-lg md:text-xl">
            At DriveX, we're revolutionizing the car rental industry by combining luxury, technology, and convenience. Our mission is to provide an unparalleled driving experience, offering a curated selection of premium vehicles for any occasion.
          </p>
          <p className="mt-4 text-lg md:text-xl">
            We believe that renting a car should be as exciting as driving it. With a seamless booking process, exceptional customer service, and a fleet of the world's most desirable cars, we make your dream drive a reality.
          </p>
        </div>
      </div>
    </section>
  );
}

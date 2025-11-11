import { cars } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Badge } from '@/components/ui/badge';
import { AnimatedSection } from '@/components/animated-section';

export default function CarDetailPage({ params }: { params: { id: string } }) {
  const car = cars.find((c) => c.id === params.id);

  if (!car) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === car.image);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative h-[60vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
        {image && (
            <Image
            src={image.imageUrl}
            alt={car.name}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 p-4 flex flex-col items-center">
            <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tighter text-shadow-lg animate-fade-in-down">
                {car.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80 text-shadow animate-fade-in-up">
                {car.brand} &bull; {car.type}
            </p>
        </div>
      </section>

      <AnimatedSection>
        <div className="container mx-auto px-4 md:px-6 py-12 md:py-24">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                <div>
                    <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl text-primary mb-4">
                        Car Details
                    </h2>
                    <div className="space-y-4">
                        <div className='flex items-center gap-4'>
                            <Badge variant="secondary">{car.type}</Badge>
                            <Badge variant="secondary">{car.brand}</Badge>
                        </div>
                        <p className="text-lg text-muted-foreground">
                            Experience the thrill of driving the {car.name}. This masterpiece from {car.brand} combines breathtaking performance with unparalleled luxury.
                        </p>
                        <div className="text-3xl font-bold text-primary">
                            ${car.pricePerDay}
                            <span className="text-sm font-medium text-muted-foreground">/day</span>
                        </div>
                    </div>
                </div>

                <div>
                    <Card className="pt-6">
                        <CardHeader>
                            <CardTitle className="font-headline text-2xl">Book This Car</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input id="name" placeholder="Enter your name" />
                                </div>
                                <div className="space-y-2">
                                <Label htmlFor="email">Email</Label>
                                <Input id="email" type="email" placeholder="Enter your email" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Select Booking Date</Label>
                                <Calendar
                                    mode="single"
                                    className="rounded-md border w-full"
                                />
                            </div>
                            <Button type="submit" className="w-full">Confirm Booking</Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
      </AnimatedSection>
    </div>
  );
}

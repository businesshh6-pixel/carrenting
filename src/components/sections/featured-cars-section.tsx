"use client";

import React, { useState } from 'react';
import Image from "next/image";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cars as allCars, Car } from "@/lib/placeholder-data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from '@/lib/utils';

type CarType = 'All' | 'Sedan' | 'SUV' | 'Sports' | 'Electric';

const carTypes: CarType[] = ['All', 'Sports', 'SUV', 'Sedan', 'Electric'];

function CarCard({ car }: { car: Car }) {
  const image = PlaceHolderImages.find(img => img.id === car.image);

  return (
    <Card className="group overflow-hidden relative border-2 border-card hover:border-primary transition-all duration-300 transform-style-3d">
      <CardContent className="p-0">
        <div className="relative h-60 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={car.name}
              fill
              className="object-cover transform transition-transform duration-500 group-hover:scale-110"
              data-ai-hint={image.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
        <div className="p-4 space-y-2 bg-card">
          <h3 className="text-lg font-bold font-headline">{car.name}</h3>
          <p className="text-sm text-muted-foreground">{car.brand} &bull; {car.type}</p>
          <div className="flex justify-between items-center pt-2">
            <p className="text-lg font-semibold text-primary">
              ${car.pricePerDay}
              <span className="text-xs text-muted-foreground">/day</span>
            </p>
            <Button asChild size="sm" variant="outline">
              <Link href={`/cars/${car.id}`}>Rent Now</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


export function FeaturedCarsSection() {
  const [activeFilter, setActiveFilter] = useState<CarType>('All');

  const filteredCars = activeFilter === 'All'
    ? allCars
    : allCars.filter(car => car.type === activeFilter);

  return (
    <section id="cars" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">Featured Cars</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore our hand-picked selection of luxury and performance vehicles.
            </p>
          </div>
        </div>
        <div className="py-12">
            <div className="flex justify-center items-center gap-2 md:gap-4 mb-8">
                {carTypes.map((type) => (
                    <Button 
                        key={type}
                        variant={activeFilter === type ? 'default' : 'ghost'}
                        onClick={() => setActiveFilter(type)}
                        className={cn("capitalize", activeFilter === type ? 'bg-primary hover:bg-primary/90' : 'text-muted-foreground')}
                    >
                        {type}
                    </Button>
                ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {filteredCars.map(car => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}

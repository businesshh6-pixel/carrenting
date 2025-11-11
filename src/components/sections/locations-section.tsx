import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { MapPin } from "lucide-react";

const locations = [
    { city: "New York", address: "123 Luxury Ave, NY" },
    { city: "Los Angeles", address: "456 Performance Dr, CA" },
    { city: "Miami", address: "789 Exotic Blvd, FL" },
    { city: "Chicago", address: "101 Skyline Rd, IL" },
];

export function LocationsSection() {
  const mapImage = PlaceHolderImages.find(p => p.id === "locations-map");

  return (
    <section id="locations" className="w-full py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">Our Locations</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Find a DriveX location near you. We're present in major cities across the country.
            </p>
          </div>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-5 items-center">
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {locations.map(loc => (
                    <Card key={loc.city} className="bg-background">
                        <CardContent className="p-4 flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h3 className="font-bold font-headline">{loc.city}</h3>
                                <p className="text-sm text-muted-foreground">{loc.address}</p>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            <div className="lg:col-span-3 rounded-lg overflow-hidden border-2 border-primary aspect-video">
              {mapImage && (
                <Image
                  src={mapImage.imageUrl}
                  alt={mapImage.description}
                  width={1200}
                  height={800}
                  className="w-full h-full object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              )}
            </div>
        </div>
      </div>
    </section>
  );
}

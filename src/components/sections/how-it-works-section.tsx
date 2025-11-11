import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, CheckCircle, KeyRound } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    icon: Car,
    title: "Choose Your Car",
    description: "Browse our extensive collection of luxury and performance vehicles and select the perfect ride for your journey.",
  },
  {
    icon: CheckCircle,
    title: "Confirm Booking",
    description: "Select your dates, confirm your details, and complete your booking seamlessly with our secure payment system.",
  },
  {
    icon: KeyRound,
    title: "Drive Away",
    description: "Pick up your keys from one of our convenient locations and start your unforgettable driving experience.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">How It Works</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Renting your dream car has never been easier. Follow these three simple steps.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 pt-12">
          {steps.map((step, index) => (
            <Card key={index} className="text-center group hover:border-primary transition-colors duration-300">
              <CardHeader>
                <div className="mx-auto bg-primary/10 rounded-full p-4 w-fit group-hover:bg-primary transition-colors duration-300">
                  <step.icon className="h-10 w-10 text-primary group-hover:text-primary-foreground" />
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <CardTitle className="text-xl font-bold font-headline">{step.title}</CardTitle>
                <p className="text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

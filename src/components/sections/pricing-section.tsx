import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Check } from "lucide-react";
import { pricingPlans } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";

export function PricingSection() {
  return (
    <section id="pricing" className="w-full py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-5xl text-primary">Pricing Plans</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Choose the plan that fits your driving style. All plans include insurance and 24/7 roadside assistance.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-8 pt-12 lg:grid-cols-3 lg:gap-12">
          {pricingPlans.map((plan) => (
            <Card key={plan.title} className={cn("flex flex-col h-full", plan.isFeatured ? "border-primary border-2 shadow-primary/20 shadow-lg" : "")}>
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold font-headline">{plan.title}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="text-center">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/day</span>
                </div>
                <ul className="space-y-3 text-sm">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className={cn("w-full", !plan.isFeatured && "bg-primary")} variant={plan.isFeatured ? 'default' : 'outline'}>
                  Choose Plan
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

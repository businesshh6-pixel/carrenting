import Link from "next/link";
import { Car } from "lucide-react";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <Car className="h-8 w-8 text-primary" />
      <span className="text-2xl font-extrabold tracking-tighter font-headline text-foreground hover:text-primary transition-colors duration-300">
        DriveX
      </span>
    </Link>
  );
}

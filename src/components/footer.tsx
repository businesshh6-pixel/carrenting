import Link from "next/link";
import { Logo } from "@/components/logo";
import { Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  const navLinks = [
    { href: "/cars", label: "Cars" },
    { href: "/locations", label: "Locations" },
    { href: "/pricing", label: "Pricing" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const socialLinks = [
    { href: "#", icon: Twitter, label: "Twitter" },
    { href: "#", icon: Linkedin, label: "LinkedIn" },
    { href: "#", icon: Instagram, label: "Instagram" },
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start gap-4">
            <Logo />
            <p className="text-sm max-w-xs">
              Drive Your Dream. Rent premium cars anytime, anywhere.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:col-span-2">
            <div className="grid gap-2">
              <h4 className="font-headline font-semibold text-lg">Quick Links</h4>
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="text-sm hover:text-primary transition-colors"
                    prefetch={false}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="grid gap-2">
              <h4 className="font-headline font-semibold text-lg">Legal</h4>
              <nav className="flex flex-col gap-2">
                <Link href="#" className="text-sm hover:text-primary transition-colors" prefetch={false}>
                  Terms of Service
                </Link>
                <Link href="#" className="text-sm hover:text-primary transition-colors" prefetch={false}>
                  Privacy Policy
                </Link>
              </nav>
            </div>
            <div className="grid gap-2">
              <h4 className="font-headline font-semibold text-lg">Social</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <Link
                    key={social.label}
                    href={social.href}
                    className="text-secondary-foreground hover:text-primary transition-colors"
                    prefetch={false}
                    aria-label={social.label}
                  >
                    <social.icon className="h-6 w-6" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border/50 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} DriveX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

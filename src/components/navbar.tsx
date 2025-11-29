import Link from "next/link";
import { CircuitBoard, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center space-x-2">
                    <CircuitBoard className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">{siteConfig.companyName}</span>
                </Link>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                    <Link href="#services" className="transition-colors hover:text-primary">
                        Services
                    </Link>
                    <Link href="#testimonials" className="transition-colors hover:text-primary">
                        Testimonials
                    </Link>
                    <Link href="#contact" className="transition-colors hover:text-primary">
                        Contact
                    </Link>
                </nav>
                <div className="flex items-center gap-4">
                    <Button asChild>
                        <a href={`tel:${siteConfig.phoneNumbers[0]}`}>
                            <Phone className="mr-2 h-4 w-4" />
                            Call Now
                        </a>
                    </Button>
                </div>
            </div>
        </header>
    );
}

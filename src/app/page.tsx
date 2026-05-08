import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { Cpu, Monitor, Layers, Home as HomeIcon, User, Phone, Mail, MapPin } from "lucide-react";
import { MapSection } from "@/components/map-section";
import { RepairForm } from "@/components/repair-form";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[650px] py-20 flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://picsum.photos/seed/tvrepair/1920/1080"
            alt="TV Repair Workshop"
            fill
            className="object-cover brightness-[0.4]"
            priority
            data-ai-hint="tv repair workshop"
          />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">
                Expert TV Repair & Service
              </h1>
              <p className="text-xl md:text-2xl text-gray-200">
                Specialized in LED, LCD, and Smart TV repairs. Circuit boards, panels, and home service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" asChild className="text-lg px-8 bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Link href="#services">View Our Services</Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="text-lg px-8 bg-transparent border-white text-white hover:bg-white hover:text-black transition-colors">
                  <a href={`tel:${siteConfig.phoneNumbers[0]}`}>Get a Free Quote</a>
                </Button>
              </div>
            </div>
            <div className="w-full">
              <RepairForm />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard
              icon={<Cpu className="h-10 w-10 text-primary" />}
              title="Circuit Board Repair"
              description="Expert diagnosis and repair of TV motherboards, power supply boards, and T-con boards."
            />
            <ServiceCard
              icon={<Monitor className="h-10 w-10 text-primary" />}
              title="TV Panel Repair"
              description="Fixing display issues, lines on screen, and color distortion for a crystal clear picture."
            />
            <ServiceCard
              icon={<Layers className="h-10 w-10 text-primary" />}
              title="TV Panel Replacement"
              description="Professional replacement of cracked or damaged screens with high-quality panels."
            />
            <ServiceCard
              icon={<HomeIcon className="h-10 w-10 text-primary" />}
              title="Home Services"
              description="Convenient doorstep service. We come to you to diagnose and fix your TV."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="My LED TV had no picture but sound. KML TV Services fixed the backlight issue in no time! Highly recommended."
              author="Rajesh Kumar"
              imageSeed="rajesh"
            />
            <TestimonialCard
              quote="Thought I needed a new TV when the screen cracked, but they replaced the panel perfectly at a fraction of the cost."
              author="Anita Sharma"
              imageSeed="anita"
            />
            <TestimonialCard
              quote="Excellent home service. The technician was polite, arrived on time, and fixed the circuit board issue on the spot."
              author="Mohammed Ali"
              imageSeed="ali"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Contact Us</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <Card className="h-full shadow-md">
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
                <CardDescription>We are here to help with all your TV repair needs.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start space-x-4">
                  <User className="h-6 w-6 text-primary mt-1 shrink-0" />
                  <div>
                    <p className="font-medium">Proprietor</p>
                    <p className="text-muted-foreground">{siteConfig.proprietorName}</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-primary mt-1 shrink-0" />
                  <div>
                    <p className="font-medium">Phone</p>
                    {siteConfig.phoneNumbers.map((num) => (
                      <p key={num} className="text-muted-foreground">
                        <a href={`tel:${num}`} className="hover:underline hover:text-primary transition-colors">{num}</a>
                      </p>
                    ))}
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-primary mt-1 shrink-0" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href={`mailto:${siteConfig.email}`} className="text-muted-foreground hover:underline hover:text-primary transition-colors">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-primary mt-1 shrink-0" />
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-muted-foreground">{siteConfig.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <div className="h-[400px] w-full rounded-xl overflow-hidden shadow-md border bg-background relative">
              <MapSection />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-none shadow-sm">
      <CardHeader>
        <div className="mb-4 p-3 bg-primary/10 w-fit rounded-full">{icon}</div>
        <CardTitle className="text-xl">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription className="text-base leading-relaxed">{description}</CardDescription>
      </CardContent>
    </Card>
  );
}

function TestimonialCard({ quote, author, imageSeed }: { quote: string; author: string; imageSeed: string }) {
  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300 border-none shadow-sm">
      <CardContent className="pt-8 flex-1">
        <blockquote className="text-lg italic text-muted-foreground leading-relaxed">&quot;{quote}&quot;</blockquote>
      </CardContent>
      <CardHeader className="flex flex-row items-center gap-4 pt-0 pb-8">
        <div className="relative h-12 w-12 rounded-full overflow-hidden ring-2 ring-primary/20">
          <Image
            src={`https://picsum.photos/seed/${imageSeed}/200/200`}
            alt={author}
            fill
            className="object-cover"
            data-ai-hint="person portrait"
          />
        </div>
        <div>
          <CardTitle className="text-base font-semibold">{author}</CardTitle>
          <CardDescription>Customer</CardDescription>
        </div>
      </CardHeader>
    </Card>
  );
}

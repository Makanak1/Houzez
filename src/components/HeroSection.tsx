import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      image: hero1,
      title: "Luxury Modern Apartment",
      subtitle: "5 Beds - 3 Baths - 3450 Sq Ft",
      price: "$5,600",
    },
    {
      image: hero2,
      title: "Contemporary Kitchen & Dining",
      subtitle: "4 Beds - 2 Baths - 2800 Sq Ft",
      price: "$4,200",
    },
  ];

  return (
    <section className="relative h-[600px] overflow-hidden">
      {/* Background Carousel */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
        </div>
      ))}

      {/* Content Overlay */}
      <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
        <div className="text-primary-foreground mb-8 max-w-xl">
          <p className="text-sm mb-2">{slides[currentSlide].subtitle}</p>
          <h1 className="text-5xl font-bold mb-4">{slides[currentSlide].title}</h1>
          <p className="text-3xl font-bold text-accent">{slides[currentSlide].price}</p>
        </div>

        {/* Search Bar */}
        <div className="bg-card rounded-lg shadow-2xl p-6 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="md:col-span-2">
              <Input
                placeholder="Enter Keyword..."
                className="h-12 bg-background"
              />
            </div>

            <Select>
              <SelectTrigger className="h-12 bg-background">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="rent">For Rent</SelectItem>
                <SelectItem value="sale">For Sale</SelectItem>
                <SelectItem value="foreclosures">Foreclosures</SelectItem>
                <SelectItem value="new">New Construction</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="h-12 bg-background">
                <SelectValue placeholder="Beds" />
              </SelectTrigger>
              <SelectContent className="bg-popover">
                <SelectItem value="1">1 Bed</SelectItem>
                <SelectItem value="2">2 Beds</SelectItem>
                <SelectItem value="3">3 Beds</SelectItem>
                <SelectItem value="4">4 Beds</SelectItem>
                <SelectItem value="5">5+ Beds</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="accent" size="lg" className="h-12">
              <Search className="mr-2 h-5 w-5" />
              Search
            </Button>
          </div>

          {/* Advanced Filters */}
          <div className="flex gap-4 mt-4 text-sm">
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              + Baths
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              + Price
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              + More Filters
            </button>
          </div>
        </div>

        {/* Carousel Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide ? "w-8 bg-accent" : "w-2 bg-primary-foreground/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

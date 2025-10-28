import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SearchFilters from "@/components/SearchFilters";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import property7 from "@/assets/property-7.jpg";
import property8 from "@/assets/property-8.jpg";
import property9 from "@/assets/property-9.jpg";
import property10 from "@/assets/property-10.jpg";
import prop1Living from "@/assets/prop1-living.jpg";
import prop1Bedroom from "@/assets/prop1-bedroom.jpg";
import prop1Bathroom from "@/assets/prop1-bathroom.jpg";
import prop1Kitchen from "@/assets/prop1-kitchen.jpg";
import prop1Dining from "@/assets/prop1-dining.jpg";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useMemo } from "react";

const Properties = () => {
  const [searchFilters, setSearchFilters] = useState({
    keyword: "",
    propertyType: "",
    location: "",
    beds: 0,
    baths: 0,
    priceRange: [200, 2500000],
    amenities: [] as string[],
  });

  const [sortBy, setSortBy] = useState("newest");

  const allProperties = useMemo(() => [
    {
      id: 1,
      images: [property1, prop1Living, prop1Bedroom, prop1Bathroom, prop1Kitchen, prop1Dining],
      title: "Modern Luxury Apartment",
      description: "Beautiful modern apartment with stunning views and contemporary finishes throughout.",
      price: "$5,600",
      beds: 5,
      baths: 3,
      sqft: 3450,
      status: "featured" as const,
      propertyType: "apartment",
      location: "newyork",
    },
    {
      id: 2,
      images: [property2, property1, property3, property4],
      title: "Bright Kitchen & Dining",
      description: "Spacious open-concept kitchen with modern appliances and natural light.",
      price: "$4,500",
      beds: 4,
      baths: 2,
      sqft: 1200,
      status: "rent" as const,
      propertyType: "condo",
      location: "losangeles",
    },
    {
      id: 3,
      images: [property3, property2, property7, property8],
      title: "Contemporary Living Space",
      description: "Light and airy living space with high ceilings and designer finishes.",
      price: "$3,800",
      beds: 3,
      baths: 2,
      sqft: 2100,
      status: "sale" as const,
      propertyType: "apartment",
      location: "chicago",
    },
    {
      id: 4,
      images: [property4, property7, property8, property3],
      title: "Minimalist Bedroom Suite",
      description: "Serene bedroom with modern design and plenty of natural light.",
      price: "$2,900",
      beds: 2,
      baths: 1,
      sqft: 850,
      status: "rent" as const,
      propertyType: "studio",
      location: "miami",
    },
    {
      id: 5,
      images: [property5, prop1Bedroom, prop1Living, property1],
      title: "Luxury Penthouse with City Views",
      description: "Spectacular penthouse featuring floor-to-ceiling windows and breathtaking skyline views.",
      price: "$8,500",
      beds: 4,
      baths: 3,
      sqft: 4200,
      status: "featured" as const,
      propertyType: "apartment",
      location: "newyork",
    },
    {
      id: 6,
      images: [property6, property2, property4],
      title: "Cozy Studio Apartment",
      description: "Compact yet stylish studio with efficient layout and modern amenities.",
      price: "$1,800",
      beds: 1,
      baths: 1,
      sqft: 550,
      status: "rent" as const,
      propertyType: "studio",
      location: "losangeles",
    },
    {
      id: 7,
      images: [property7, property4, property8, property3],
      title: "Spacious Master Suite",
      description: "Elegant bedroom suite with walk-in closet and ensuite bathroom.",
      price: "$6,200",
      beds: 3,
      baths: 2,
      sqft: 2800,
      status: "sale" as const,
      propertyType: "house",
      location: "chicago",
    },
    {
      id: 8,
      images: [property8, prop1Bathroom, property7, property5],
      title: "Modern Spa-Like Bathroom",
      description: "Luxurious apartment featuring premium finishes and designer bathroom.",
      price: "$5,100",
      beds: 2,
      baths: 2,
      sqft: 1600,
      status: "featured" as const,
      propertyType: "apartment",
      location: "miami",
    },
    {
      id: 9,
      images: [property9, prop1Dining, prop1Kitchen, property2],
      title: "Elegant Dining & Entertainment",
      description: "Sophisticated apartment perfect for hosting with formal dining room.",
      price: "$7,300",
      beds: 4,
      baths: 3,
      sqft: 3800,
      status: "sale" as const,
      propertyType: "villa",
      location: "miami",
    },
    {
      id: 10,
      images: [property10, property6, property4, property3],
      title: "Home Office Haven",
      description: "Modern apartment with dedicated workspace and built-in storage solutions.",
      price: "$3,400",
      beds: 2,
      baths: 2,
      sqft: 1400,
      status: "rent" as const,
      propertyType: "condo",
      location: "newyork",
    },
  ], []);

  const filteredProperties = useMemo(() => {
    let filtered = [...allProperties];

    // Keyword search
    if (searchFilters.keyword) {
      const keyword = searchFilters.keyword.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(keyword) ||
          p.description.toLowerCase().includes(keyword)
      );
    }

    // Property type filter
    if (searchFilters.propertyType && searchFilters.propertyType !== "all") {
      filtered = filtered.filter((p) => p.propertyType === searchFilters.propertyType);
    }

    // Location filter
    if (searchFilters.location && searchFilters.location !== "all") {
      filtered = filtered.filter((p) => p.location === searchFilters.location);
    }

    // Beds filter
    if (searchFilters.beds > 0) {
      filtered = filtered.filter((p) => p.beds >= searchFilters.beds);
    }

    // Baths filter
    if (searchFilters.baths > 0) {
      filtered = filtered.filter((p) => p.baths >= searchFilters.baths);
    }

    // Price range filter
    const priceValue = (price: string) => parseInt(price.replace(/[$,]/g, ""));
    filtered = filtered.filter((p) => {
      const price = priceValue(p.price);
      return price >= searchFilters.priceRange[0] && price <= searchFilters.priceRange[1];
    });

    // Sort
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => priceValue(a.price) - priceValue(b.price));
        break;
      case "price-high":
        filtered.sort((a, b) => priceValue(b.price) - priceValue(a.price));
        break;
      case "beds":
        filtered.sort((a, b) => b.beds - a.beds);
        break;
      default:
        break;
    }

    return filtered;
  }, [searchFilters, sortBy, allProperties]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Dream Property</h1>
          <p className="text-xl text-primary-foreground/80">
            Browse through our extensive collection of premium properties
          </p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 bg-secondary/30">
        <div className="container mx-auto px-4">
          <SearchFilters onSearch={setSearchFilters} />
        </div>
      </section>

      {/* Results Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">Available Properties</h2>
              <p className="text-muted-foreground">Showing {filteredProperties.length} properties</p>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="beds">Most Bedrooms</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredProperties.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-muted-foreground">No properties found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Properties;

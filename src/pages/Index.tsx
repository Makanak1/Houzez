import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import MeetOurAgents from "@/components/MeetOurAgents";
import Testimonials from "@/components/Testimonials";
import PropertyCard from "@/components/PropertyCard";
import Footer from "@/components/Footer";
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

const Index = () => {
  const properties = [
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
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />

      {/* Featured Properties Section */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-foreground mb-4">Discover Our Best Deals</h2>
            <p className="text-muted-foreground text-lg">
              Explore our handpicked selection of premium properties offering exceptional value and quality
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {properties.map((property) => (
              <PropertyCard key={property.id} {...property} />
            ))}
          </div>

          {/* Property Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="bg-card p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-primary mb-2">10</div>
              <div className="text-muted-foreground">Total Properties</div>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-rent mb-2">5</div>
              <div className="text-muted-foreground">For Rent</div>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-sale mb-2">3</div>
              <div className="text-muted-foreground">For Sale</div>
            </div>
            <div className="bg-card p-6 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-featured mb-2">3</div>
              <div className="text-muted-foreground">Featured</div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <MeetOurAgents />

      <Testimonials />

      <Footer />
    </div>
  );
};

export default Index;

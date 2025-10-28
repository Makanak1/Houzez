import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Ruler, ChevronLeft, ChevronRight, MapPin, Mail, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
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

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    realtorId: "",
  });

  const properties = [
    {
      id: 1,
      images: [property1, prop1Living, prop1Bedroom, prop1Bathroom, prop1Kitchen, prop1Dining],
      imageDescriptions: [
        "Stunning exterior view with modern architecture",
        "Spacious living room with floor-to-ceiling windows",
        "Master bedroom with elegant design and natural light",
        "Luxurious spa-like bathroom with premium fixtures",
        "Chef's kitchen with high-end appliances",
        "Formal dining area perfect for entertaining"
      ],
      title: "Modern Luxury Apartment",
      description: "This beautiful modern apartment features stunning views and contemporary finishes throughout. Located in the heart of downtown, this property offers the perfect blend of luxury and convenience. The open-concept design maximizes natural light and creates a spacious feel throughout the entire unit.",
      price: "$5,600",
      beds: 5,
      baths: 3,
      sqft: 3450,
      status: "featured" as const,
      location: "Downtown Manhattan, New York",
      features: ["Air Conditioning", "Swimming Pool", "Gym", "24/7 Security", "Parking", "WiFi"],
    },
    {
      id: 2,
      images: [property2, property1, property3, property4],
      imageDescriptions: [
        "Modern kitchen with island and dining space",
        "Open concept living area",
        "Bright and airy second bedroom",
        "Contemporary bathroom design"
      ],
      title: "Bright Kitchen & Dining",
      description: "Spacious open-concept kitchen with modern appliances and natural light. This property features top-of-the-line finishes and a functional layout perfect for daily living and entertaining.",
      price: "$4,500",
      beds: 4,
      baths: 2,
      sqft: 1200,
      status: "rent" as const,
      location: "Brooklyn Heights, New York",
      features: ["Dishwasher", "Balcony", "Parking", "Pet Friendly"],
    },
    {
      id: 3,
      images: [property3, property2, property7, property8],
      imageDescriptions: [
        "Elegant living space with high ceilings",
        "Modern kitchen area",
        "Peaceful bedroom retreat",
        "Contemporary bathroom amenities"
      ],
      title: "Contemporary Living Space",
      description: "Light and airy living space with high ceilings and designer finishes. This home offers a perfect combination of style and comfort in a sought-after neighborhood.",
      price: "$3,800",
      beds: 3,
      baths: 2,
      sqft: 2100,
      status: "sale" as const,
      location: "Los Angeles, California",
      features: ["Central AC", "Hardwood Floors", "Walk-in Closet", "Washer/Dryer"],
    },
    {
      id: 4,
      images: [property4, property7, property8, property3],
      imageDescriptions: [
        "Serene bedroom with modern design",
        "Additional sleeping area",
        "Clean and modern bathroom",
        "Cozy living space"
      ],
      title: "Minimalist Bedroom Suite",
      description: "Serene bedroom with modern design and plenty of natural light. A peaceful retreat perfect for those who appreciate minimalist aesthetics and functional design.",
      price: "$2,900",
      beds: 2,
      baths: 1,
      sqft: 850,
      status: "rent" as const,
      location: "Chicago, Illinois",
      features: ["Air Conditioning", "WiFi", "Furnished"],
    },
    {
      id: 5,
      images: [property5, prop1Bedroom, prop1Living, property1],
      imageDescriptions: [
        "Breathtaking city skyline views",
        "Luxurious master suite",
        "Open living area with panoramic views",
        "Premium finishes throughout"
      ],
      title: "Luxury Penthouse with City Views",
      description: "Spectacular penthouse featuring floor-to-ceiling windows and breathtaking skyline views. This extraordinary residence offers the ultimate in luxury urban living.",
      price: "$8,500",
      beds: 4,
      baths: 3,
      sqft: 4200,
      status: "featured" as const,
      location: "Miami, Florida",
      features: ["Concierge", "Rooftop Access", "Smart Home", "Wine Cellar", "Private Elevator"],
    },
    {
      id: 6,
      images: [property6, property2, property4],
      imageDescriptions: [
        "Efficient studio layout",
        "Multi-functional living space",
        "Modern bathroom design"
      ],
      title: "Cozy Studio Apartment",
      description: "Compact yet stylish studio with efficient layout and modern amenities. Perfect for young professionals or students seeking convenience and affordability.",
      price: "$1,800",
      beds: 1,
      baths: 1,
      sqft: 550,
      status: "rent" as const,
      location: "Boston, Massachusetts",
      features: ["WiFi", "Laundry", "Pet Friendly"],
    },
    {
      id: 7,
      images: [property7, property4, property8, property3],
      imageDescriptions: [
        "Elegant master bedroom suite",
        "Second bedroom view",
        "Spa-like ensuite bathroom",
        "Additional living area"
      ],
      title: "Spacious Master Suite",
      description: "Elegant bedroom suite with walk-in closet and ensuite bathroom. This property offers resort-style living with attention to every detail.",
      price: "$6,200",
      beds: 3,
      baths: 2,
      sqft: 2800,
      status: "sale" as const,
      location: "San Diego, California",
      features: ["Ocean View", "Balcony", "Fireplace", "Granite Counters"],
    },
    {
      id: 8,
      images: [property8, prop1Bathroom, property7, property5],
      imageDescriptions: [
        "Modern property exterior",
        "Luxurious spa bathroom with soaking tub",
        "Comfortable bedroom space",
        "Premium living area"
      ],
      title: "Modern Spa-Like Bathroom",
      description: "Luxurious apartment featuring premium finishes and designer bathroom. Every detail has been carefully curated for the discerning buyer.",
      price: "$5,100",
      beds: 2,
      baths: 2,
      sqft: 1600,
      status: "featured" as const,
      location: "Seattle, Washington",
      features: ["Spa Tub", "Heated Floors", "Designer Fixtures", "Rain Shower"],
    },
    {
      id: 9,
      images: [property9, prop1Dining, prop1Kitchen, property2],
      imageDescriptions: [
        "Sophisticated living space",
        "Formal dining room with chandelier",
        "Gourmet kitchen setup",
        "Additional entertaining area"
      ],
      title: "Elegant Dining & Entertainment",
      description: "Sophisticated apartment perfect for hosting with formal dining room. This home is designed for those who love to entertain in style.",
      price: "$7,300",
      beds: 4,
      baths: 3,
      sqft: 3800,
      status: "sale" as const,
      location: "Austin, Texas",
      features: ["Wine Cooler", "Butler's Pantry", "Wet Bar", "Surround Sound"],
    },
    {
      id: 10,
      images: [property10, property6, property4, property3],
      imageDescriptions: [
        "Contemporary home office space",
        "Flexible workspace area",
        "Quiet bedroom retreat",
        "Modern living amenities"
      ],
      title: "Home Office Haven",
      description: "Modern apartment with dedicated workspace and built-in storage solutions. Perfect for remote workers seeking a productive home environment.",
      price: "$3,400",
      beds: 2,
      baths: 2,
      sqft: 1400,
      status: "rent" as const,
      location: "Portland, Oregon",
      features: ["Home Office", "High-Speed Internet", "Built-in Desk", "Natural Light"],
    },
  ];

  const realtors = [
    { id: 1, name: "Sarah Johnson", email: "sarah.j@houzez.com", phone: "(555) 123-4567" },
    { id: 2, name: "Michael Chen", email: "michael.c@houzez.com", phone: "(555) 234-5678" },
    { id: 3, name: "Emily Rodriguez", email: "emily.r@houzez.com", phone: "(555) 345-6789" },
    { id: 4, name: "David Thompson", email: "david.t@houzez.com", phone: "(555) 456-7890" },
  ];

  const property = properties.find((p) => p.id === Number(id));

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Property Not Found</h1>
          <Button onClick={() => navigate("/properties")}>Back to Properties</Button>
        </div>
        <Footer />
      </div>
    );
  }

  const getBadgeVariant = (status: string) => {
    switch (status) {
      case "featured":
        return "default";
      case "rent":
        return "secondary";
      case "sale":
        return "outline";
      default:
        return "default";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "featured":
        return "Featured";
      case "rent":
        return "For Rent";
      case "sale":
        return "For Sale";
      default:
        return status;
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !formData.realtorId) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    const selectedRealtor = realtors.find(r => r.id === Number(formData.realtorId));
    
    toast({
      title: "Inquiry Sent!",
      description: `Your inquiry has been sent to ${selectedRealtor?.name}. They will contact you shortly.`,
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
      realtorId: "",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate("/properties")}
          className="mb-6"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Properties
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <div className="relative">
              <div className="relative h-[500px] rounded-lg overflow-hidden group">
                <img
                  src={property.images[currentImageIndex]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
                
                <div className="absolute top-4 right-4">
                  <Badge variant={getBadgeVariant(property.status)} className="text-sm font-semibold">
                    {getStatusText(property.status)}
                  </Badge>
                </div>

                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/80 hover:bg-background p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {property.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex
                          ? "bg-primary w-8"
                          : "bg-background/60 hover:bg-background/80"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Image Description */}
              <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  {property.imageDescriptions[currentImageIndex]}
                </p>
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-6 gap-2">
              {property.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative h-20 rounded-lg overflow-hidden ${
                    index === currentImageIndex ? "ring-2 ring-primary" : ""
                  }`}
                >
                  <img
                    src={image}
                    alt={`View ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Property Details */}
            <Card>
              <CardContent className="p-6">
                <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="h-4 w-4" />
                  <span>{property.location}</span>
                </div>
                
                <div className="flex items-center gap-6 mb-6 pb-6 border-b">
                  <div className="flex items-center gap-2">
                    <Bed className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.beds}</span>
                    <span className="text-sm text-muted-foreground">Beds</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bath className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.baths}</span>
                    <span className="text-sm text-muted-foreground">Baths</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Ruler className="h-5 w-5 text-muted-foreground" />
                    <span className="font-semibold">{property.sqft.toLocaleString()}</span>
                    <span className="text-sm text-muted-foreground">sqft</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-primary mb-4">
                    {property.price}
                    <span className="text-lg font-normal text-muted-foreground">
                      {property.status === "rent" ? "/month" : ""}
                    </span>
                  </h2>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-3">Description</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {property.description}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold mb-3">Features & Amenities</h3>
                  <div className="flex flex-wrap gap-2">
                    {property.features.map((feature, index) => (
                      <Badge key={index} variant="secondary">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Inquiry Form */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Schedule a Viewing</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Input
                      placeholder="Your Name *"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="email"
                      placeholder="Email Address *"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Input
                      type="tel"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Select
                      value={formData.realtorId}
                      onValueChange={(value) => setFormData({ ...formData, realtorId: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select Realtor *" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover">
                        {realtors.map((realtor) => (
                          <SelectItem key={realtor.id} value={String(realtor.id)}>
                            {realtor.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Textarea
                      placeholder="Message (Optional)"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <Button type="submit" variant="accent" className="w-full">
                    Send Inquiry
                  </Button>
                </form>

                {formData.realtorId && (
                  <div className="mt-6 pt-6 border-t">
                    <h4 className="font-semibold mb-3">Agent Contact</h4>
                    {realtors
                      .filter((r) => r.id === Number(formData.realtorId))
                      .map((realtor) => (
                        <div key={realtor.id} className="space-y-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Phone className="h-4 w-4" />
                            <span>{realtor.phone}</span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            <span className="truncate">{realtor.email}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
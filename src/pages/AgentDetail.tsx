import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Star, MapPin, ArrowLeft } from "lucide-react";
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";
import agent3 from "@/assets/agent-3.jpg";
import agent4 from "@/assets/agent-4.jpg";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";

const AgentDetail = () => {
  const { id } = useParams();

  const agents = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Senior Real Estate Agent",
      rating: 4.9,
      properties: 45,
      phone: "(555) 123-4567",
      email: "sarah.j@houzez.com",
      specialty: "Luxury Homes",
      image: agent1,
      bio: "With over 15 years of experience in luxury real estate, Sarah has helped hundreds of clients find their dream homes. Her dedication to excellence and personal approach has made her one of our top-rated agents.",
      yearsExperience: 15,
      languages: ["English", "Spanish"],
      certifications: ["Certified Luxury Home Marketing Specialist", "Real Estate Broker License"],
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "Property Specialist",
      rating: 4.8,
      properties: 38,
      phone: "(555) 234-5678",
      email: "michael.c@houzez.com",
      specialty: "Commercial",
      image: agent2,
      bio: "Michael specializes in commercial properties and investment opportunities. His analytical approach and market knowledge have helped numerous investors maximize their returns.",
      yearsExperience: 10,
      languages: ["English", "Mandarin"],
      certifications: ["Commercial Real Estate Specialist", "Investment Property Expert"],
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "Real Estate Consultant",
      rating: 5.0,
      properties: 52,
      phone: "(555) 345-6789",
      email: "emily.r@houzez.com",
      specialty: "Residential",
      image: agent3,
      bio: "Emily is passionate about helping families find their perfect home. Her attention to detail and commitment to client satisfaction has earned her a perfect 5.0 rating.",
      yearsExperience: 12,
      languages: ["English", "Spanish", "French"],
      certifications: ["Accredited Buyer's Representative", "Seller Representative Specialist"],
    },
    {
      id: 4,
      name: "David Thompson",
      title: "Senior Agent",
      rating: 4.7,
      properties: 41,
      phone: "(555) 456-7890",
      email: "david.t@houzez.com",
      specialty: "Apartments",
      image: agent4,
      bio: "David focuses on urban living and apartment complexes. His expertise in city real estate and negotiation skills ensure the best deals for his clients.",
      yearsExperience: 8,
      languages: ["English"],
      certifications: ["Apartment Specialist", "Urban Real Estate Expert"],
    },
  ];

  const agentProperties = [
    {
      id: 1,
      title: "Modern Luxury Villa",
      price: "$1,250,000",
      location: "Beverly Hills, CA",
      beds: 5,
      baths: 4,
      sqft: 4500,
      type: "For Sale",
      image: property1,
      agentId: 1,
    },
    {
      id: 2,
      title: "Downtown Penthouse",
      price: "$850,000",
      location: "Manhattan, NY",
      beds: 3,
      baths: 2,
      sqft: 2200,
      type: "For Sale",
      image: property2,
      agentId: 1,
    },
    {
      id: 3,
      title: "Beachfront Property",
      price: "$2,100,000",
      location: "Miami Beach, FL",
      beds: 4,
      baths: 3,
      sqft: 3800,
      type: "For Sale",
      image: property3,
      agentId: 1,
    },
    {
      id: 4,
      title: "Commercial Office Space",
      price: "$3,500/month",
      location: "Chicago, IL",
      beds: null,
      baths: 2,
      sqft: 5000,
      type: "For Rent",
      image: property4,
      agentId: 2,
    },
    {
      id: 5,
      title: "Retail Shopping Center",
      price: "$4,200,000",
      location: "Los Angeles, CA",
      beds: null,
      baths: 4,
      sqft: 15000,
      type: "For Sale",
      image: property5,
      agentId: 2,
    },
    {
      id: 6,
      title: "Family Home",
      price: "$650,000",
      location: "Austin, TX",
      beds: 4,
      baths: 3,
      sqft: 2800,
      type: "For Sale",
      image: property6,
      agentId: 3,
    },
  ];

  const agent = agents.find((a) => a.id === Number(id));
  const properties = agentProperties.filter((p) => p.agentId === Number(id));

  if (!agent) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Agent Not Found</h1>
          <Link to="/realtors">
            <Button variant="accent">Back to Realtors</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Back Button */}
      <div className="container mx-auto px-4 pt-8">
        <Link to="/realtors">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Realtors
          </Button>
        </Link>
      </div>

      {/* Agent Profile Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="grid md:grid-cols-[300px,1fr] gap-8">
                {/* Agent Image */}
                <div className="h-[400px] md:h-auto bg-gradient-to-br from-primary/20 to-accent/20">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Agent Info */}
                <div className="p-8">
                  <h1 className="text-4xl font-bold mb-2">{agent.name}</h1>
                  <p className="text-xl text-muted-foreground mb-4">{agent.title}</p>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-accent text-accent" />
                      <span className="text-lg font-semibold">{agent.rating}</span>
                    </div>
                    <span className="text-muted-foreground">
                      {agent.properties} properties sold
                    </span>
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                      {agent.specialty}
                    </span>
                  </div>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {agent.bio}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="font-semibold mb-2">Contact Information</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <span>{agent.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="h-4 w-4 text-muted-foreground" />
                          <span>{agent.email}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-2">Experience</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {agent.yearsExperience} years in real estate
                      </p>
                      <h3 className="font-semibold mb-2">Languages</h3>
                      <p className="text-sm text-muted-foreground">
                        {agent.languages.join(", ")}
                      </p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="font-semibold mb-2">Certifications</h3>
                    <ul className="space-y-1">
                      {agent.certifications.map((cert, index) => (
                        <li key={index} className="text-sm text-muted-foreground">
                          • {cert}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    <Button variant="accent" size="lg" asChild>
                      <a href={`mailto:${agent.email}`}>
                        <Mail className="h-4 w-4 mr-2" />
                        Email Agent
                      </a>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <a href={`tel:${agent.phone}`}>
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Properties Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">
            Properties by {agent.name.split(" ")[0]}
          </h2>

          {properties.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <Card key={property.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative h-64">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                        {property.type}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-2">{property.title}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-3">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{property.location}</span>
                    </div>
                    <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                      {property.beds && <span>{property.beds} Beds</span>}
                      <span>{property.baths} Baths</span>
                      <span>{property.sqft} sqft</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">
                        {property.price}
                      </span>
                      <Button variant="accent" asChild>
                        <Link to={`/property/${property.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No properties currently listed by this agent.
            </p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AgentDetail;

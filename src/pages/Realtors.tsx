import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Star } from "lucide-react";
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";
import agent3 from "@/assets/agent-3.jpg";
import agent4 from "@/assets/agent-4.jpg";

const Realtors = () => {
  const realtors = [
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
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Meet Our Expert Realtors</h1>
          <p className="text-xl text-primary-foreground/80">
            Professional agents dedicated to finding your perfect property
          </p>
        </div>
      </section>

      {/* Realtors Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {realtors.map((realtor) => (
              <Card key={realtor.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <img
                    src={realtor.image}
                    alt={realtor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-1">{realtor.name}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{realtor.title}</p>
                  
                  <div className="flex items-center gap-1 mb-4">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span className="text-sm font-semibold">{realtor.rating}</span>
                    <span className="text-sm text-muted-foreground ml-2">
                      {realtor.properties} properties
                    </span>
                  </div>

                  <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{realtor.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span className="truncate">{realtor.email}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-medium rounded-full">
                      {realtor.specialty}
                    </span>
                  </div>

                  <Button variant="accent" className="w-full" asChild>
                    <Link to={`/agent/${realtor.id}`}>Contact Agent</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Realtors;

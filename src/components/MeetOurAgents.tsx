import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";
import agent3 from "@/assets/agent-3.jpg";
import agent4 from "@/assets/agent-4.jpg";

const MeetOurAgents = () => {
  const agents = [
    {
      id: 1,
      name: "Vincent Fuller",
      title: "Company Agent, Country House Real Estate",
      description: "Specialized in luxury country estates with over 15 years of experience. Known for exceptional client service and deep market knowledge in rural properties.",
      image: agent1,
    },
    {
      id: 2,
      name: "Brittany Watkins",
      title: "Company Agent, All American Real Estate",
      description: "Expert in residential properties and first-time homebuyers. Passionate about helping families find their perfect home with personalized guidance.",
      image: agent2,
    },
    {
      id: 3,
      name: "Michelle Ramirez",
      title: "Company Agent, Modern House Real Estate",
      description: "Contemporary design specialist focusing on modern architecture and urban living. Dedicated to matching clients with cutting-edge properties.",
      image: agent3,
    },
    {
      id: 4,
      name: "Samuel Palmer",
      title: "Company Agent, Modern House Real Estate",
      description: "Investment property expert with a proven track record in commercial and residential real estate. Committed to maximizing client returns.",
      image: agent4,
    },
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Meet Our Agents</h2>
          <p className="text-muted-foreground text-lg">
            Our experienced team of real estate professionals is here to help you every step of the way
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent) => (
            <Card key={agent.id} className="border-0 shadow-none bg-transparent text-center">
              <CardContent className="p-6">
                <div className="mb-6">
                  <img
                    src={agent.image}
                    alt={agent.name}
                    className="w-48 h-48 rounded-full mx-auto object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-xl font-semibold text-primary mb-2">{agent.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{agent.title}</p>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {agent.description}
                </p>
                <Link
                  to="/realtors"
                  className="text-primary hover:text-primary/80 text-sm font-medium transition-colors"
                >
                  View Profile
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MeetOurAgents;

import { Users, Clock, Handshake, Scale, TrendingUp, Settings } from "lucide-react";

const WhyChooseUs = () => {
  const features = [
    {
      icon: Users,
      title: "Customer Relationship Management",
      description: "Build lasting relationships with our powerful CRM tools designed specifically for real estate professionals to track and manage client interactions.",
    },
    {
      icon: Clock,
      title: "Design Custom Leads Capture Forms",
      description: "Create beautiful, conversion-optimized lead capture forms that integrate seamlessly with your workflow and help you grow your business.",
    },
    {
      icon: Handshake,
      title: "Manage Real Estate Inquiries",
      description: "Streamline your inquiry management with automated responses, intelligent routing, and comprehensive tracking to never miss an opportunity.",
    },
    {
      icon: Scale,
      title: "Easy To Get Started",
      description: "Get up and running in minutes with our intuitive platform. No technical expertise required - just sign up and start listing properties.",
    },
    {
      icon: TrendingUp,
      title: "Pre-Built Websites",
      description: "Launch your professional real estate website instantly with our stunning pre-built templates designed to showcase properties and attract clients.",
    },
    {
      icon: Settings,
      title: "Highly Customizable",
      description: "Tailor every aspect of your platform to match your brand and workflow. Our flexible system adapts to your unique business needs.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Why Houzez Is The Best Choice?
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover the powerful features that make our platform the top choice for real estate professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group hover:shadow-lg transition-all duration-300 p-6 rounded-lg"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="w-7 h-7 text-foreground" strokeWidth={1.5} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    <button className="text-primary hover:text-primary/80 font-medium text-sm transition-colors">
                      Read More
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;

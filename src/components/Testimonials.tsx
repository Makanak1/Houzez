import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "Working with this team was an absolute pleasure. They helped us find our dream home in just three weeks! Their professionalism and market knowledge made the entire process smooth and stress-free.",
      author: "Roy Bennett",
      company: "Company Inc.",
      image: testimonial1,
    },
    {
      id: 2,
      quote: "Exceptional service from start to finish. They listened to our needs and found us the perfect investment property. We couldn't be happier with the results and would highly recommend them to anyone.",
      author: "Kenya Soval",
      company: "Company Inc.",
      image: testimonial2,
    },
  ];

  return (
    <section className="py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Testimonials</h2>
          <p className="text-muted-foreground text-lg">
            See what our satisfied clients have to say about their experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-card border-0 shadow-lg p-8">
              <CardContent className="p-0">
                <Quote className="w-16 h-16 text-muted-foreground/20 mb-6" />
                <p className="text-muted-foreground text-base leading-relaxed mb-8">
                  {testimonial.quote}
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.author}</h4>
                    <p className="text-sm text-muted-foreground italic">{testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

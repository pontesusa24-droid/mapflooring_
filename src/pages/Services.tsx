import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Bath, ChefHat, Hammer, Sparkles, CheckCircle } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Bath,
      title: "Bathroom Flooring",
      description: "Transform your bathroom with premium flooring solutions designed for moisture resistance and timeless beauty.",
      features: [
        "Porcelain and ceramic tile installation",
        "Natural stone flooring",
        "Luxury vinyl plank",
        "Heated floor systems",
        "Waterproof installations",
      ],
    },
    {
      icon: ChefHat,
      title: "Kitchen Flooring",
      description: "Elevate your kitchen with durable, elegant flooring that combines style with practical functionality.",
      features: [
        "Hardwood floor installation",
        "Large format tile",
        "Luxury vinyl tile",
        "Eco-friendly options",
        "Custom patterns and designs",
      ],
    },
    {
      icon: Hammer,
      title: "Floor Preparation",
      description: "Expert preparation ensures a perfect foundation for your new floors.",
      features: [
        "Subfloor inspection and repair",
        "Floor leveling",
        "Moisture testing",
        "Old flooring removal",
        "Surface preparation",
      ],
    },
    {
      icon: Sparkles,
      title: "Custom Installations",
      description: "Bring your unique vision to life with our custom flooring solutions.",
      features: [
        "Designer tile patterns",
        "Mixed material installations",
        "Accent borders and inlays",
        "Custom color matching",
        "Specialty finishes",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive flooring solutions tailored to your needs
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {services.map((service, index) => (
              <Card 
                key={index} 
                className="shadow-medium hover:shadow-strong transition-all border-none animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-primary rounded-lg flex items-center justify-center mb-4">
                    <service.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-2xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-secondary mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Process Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
              Our Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Consultation", desc: "We discuss your vision, needs, and budget" },
                { step: "02", title: "Planning", desc: "Detailed measurements and material selection" },
                { step: "03", title: "Installation", desc: "Expert craftsmanship with attention to detail" },
                { step: "04", title: "Completion", desc: "Final inspection and your satisfaction" },
              ].map((item, index) => (
                <Card 
                  key={index} 
                  className="text-center shadow-soft border-none animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6">
                    <div className="text-5xl font-bold text-accent mb-4">{item.step}</div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <Card className="shadow-strong border-none bg-gradient-hero text-primary-foreground animate-fade-in">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                Contact us today for a free consultation and detailed quote for your flooring project.
              </p>
              <Button variant="gold" size="lg" asChild>
                <Link to="/contact">Request Free Quote</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;

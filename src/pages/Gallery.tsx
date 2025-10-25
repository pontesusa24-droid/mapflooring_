import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import kitchen1 from "@/assets/gallery-kitchen-1.jpg";
import bathroom1 from "@/assets/gallery-bathroom-1.jpg";
import detail1 from "@/assets/gallery-detail-1.jpg";
import kitchen2 from "@/assets/gallery-kitchen-2.jpg";
import bathroom2 from "@/assets/gallery-bathroom-2.jpg";
import heroImage from "@/assets/hero-bathroom.jpg";

const Gallery = () => {
  const galleryItems = [
    {
      image: heroImage,
      title: "Luxury Master Bathroom",
      description: "Premium marble flooring with elegant fixtures",
      category: "Bathroom",
    },
    {
      image: kitchen1,
      title: "Modern Kitchen",
      description: "Rich hardwood flooring in wide planks",
      category: "Kitchen",
    },
    {
      image: bathroom1,
      title: "Spa-Style Bathroom",
      description: "Intricate mosaic tile patterns",
      category: "Bathroom",
    },
    {
      image: detail1,
      title: "Detailed Craftsmanship",
      description: "Close-up of premium porcelain tiles",
      category: "Detail",
    },
    {
      image: kitchen2,
      title: "Contemporary Kitchen",
      description: "Large format gray porcelain tiles",
      category: "Kitchen",
    },
    {
      image: bathroom2,
      title: "Elegant Bathroom",
      description: "Herringbone wood-look tile flooring",
      category: "Bathroom",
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
              Our Gallery
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore our portfolio of exquisite flooring installations
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) => (
              <Card 
                key={index}
                className="overflow-hidden shadow-medium hover:shadow-strong transition-all hover:scale-105 border-none group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-gold text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold shadow-gold">
                      {item.category}
                    </span>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 text-center animate-fade-in">
            <Card className="shadow-strong border-none bg-gradient-hero text-primary-foreground">
              <CardContent className="p-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Love What You See?
                </h2>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Let's create something beautiful for your home. Contact us today to discuss your project.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Gallery;

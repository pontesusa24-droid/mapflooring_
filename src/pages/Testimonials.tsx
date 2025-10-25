import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Charleston, SC",
      rating: 5,
      text: "Map Flooring completely transformed our master bathroom! The attention to detail was incredible, and the marble tile work is absolutely stunning. They were professional, on time, and cleaned up perfectly after each day. Highly recommend!",
    },
    {
      name: "Michael Chen",
      location: "Mount Pleasant, SC",
      rating: 5,
      text: "We hired Map Flooring for our kitchen renovation, and we couldn't be happier. The hardwood flooring they installed is gorgeous and has held up beautifully. The team was knowledgeable, courteous, and their craftsmanship is top-notch.",
    },
    {
      name: "Jennifer Martinez",
      location: "Summerville, SC",
      rating: 5,
      text: "Outstanding work! They installed custom tile flooring in both our bathrooms, and the results exceeded our expectations. The team listened to our vision and made excellent recommendations. The quality of work is exceptional.",
    },
    {
      name: "David Thompson",
      location: "North Charleston, SC",
      rating: 5,
      text: "Map Flooring did an amazing job with our kitchen floor. From the initial consultation to the final installation, everything was handled professionally. The large format tiles look incredible, and the installation was flawless.",
    },
    {
      name: "Lisa Anderson",
      location: "Goose Creek, SC",
      rating: 5,
      text: "I'm so impressed with the quality of work from Map Flooring. They installed luxury vinyl in our bathroom, and it looks like real marble! The team was respectful of our home and completed the project on schedule. Worth every penny!",
    },
    {
      name: "Robert Williams",
      location: "James Island, SC",
      rating: 5,
      text: "Exceptional service and craftsmanship! Our new kitchen floor is beautiful, and Map Flooring made the whole process easy and stress-free. They answered all our questions and made sure we were completely satisfied. Highly professional!",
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
              Client Testimonials
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Hear what our satisfied customers have to say about their experience with Map Flooring
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {testimonials.map((testimonial, index) => (
              <Card 
                key={index}
                className="shadow-medium hover:shadow-strong transition-all border-none relative overflow-hidden animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <Quote className="w-12 h-12 text-accent opacity-20 absolute top-4 right-4" />
                  
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                    ))}
                  </div>

                  {/* Testimonial Text */}
                  <p className="text-muted-foreground mb-6 italic">
                    "{testimonial.text}"
                  </p>

                  {/* Author Info */}
                  <div className="border-t border-border pt-4">
                    <p className="font-bold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="animate-fade-in">
            <Card className="shadow-strong border-none bg-gradient-hero text-primary-foreground">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Join Our Satisfied Customers
                </h2>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                  Experience the same level of quality and professionalism that our clients rave about. 
                  Let us transform your space with premium flooring solutions.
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

export default Testimonials;

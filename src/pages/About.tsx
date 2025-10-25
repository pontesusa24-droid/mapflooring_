import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Heart, Lightbulb } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              About Map Flooring
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your trusted partner in creating beautiful, lasting floors
            </p>
          </div>

          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-20 animate-fade-in">
            <Card className="shadow-medium border-none">
              <CardContent className="p-8 md:p-12">
                <h2 className="text-3xl font-bold mb-6 text-foreground">Our Story</h2>
                <div className="space-y-4 text-muted-foreground text-lg">
                  <p>
                    At Map Flooring, we believe that exceptional flooring transforms more than
                    just spaces—it transforms lives. With years of dedicated experience in
                    premium flooring installation, we've built our reputation on precision,
                    quality, and unwavering commitment to customer satisfaction.
                  </p>
                  <p>
                    Specializing in luxury bathroom and kitchen flooring, we understand that
                    these spaces are the heart of your home. Every project we undertake is
                    approached with meticulous attention to detail, using only the finest
                    materials and latest installation techniques.
                  </p>
                  <p>
                    Our team of skilled craftsmen brings passion and expertise to every
                    installation, ensuring that your vision becomes a stunning reality. From
                    intricate tile patterns to elegant hardwood finishes, we handle each
                    project with the care and precision it deserves.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="shadow-medium hover:shadow-strong transition-all border-none animate-fade-in">
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Excellence</h3>
                  <p className="text-muted-foreground">
                    We strive for perfection in every installation, using premium materials
                    and proven techniques to deliver superior results.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-all border-none animate-fade-in" style={{ animationDelay: "0.1s" }}>
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-secondary rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-10 h-10 text-secondary-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Integrity</h3>
                  <p className="text-muted-foreground">
                    Honest communication, transparent pricing, and reliable service form
                    the foundation of our relationships with every client.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-all border-none animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <CardContent className="p-8 text-center">
                  <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                    <Lightbulb className="w-10 h-10 text-accent-foreground" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-foreground">Innovation</h3>
                  <p className="text-muted-foreground">
                    We stay current with the latest flooring trends and technologies to
                    offer you cutting-edge solutions for your home.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Commitment Section */}
          <div className="max-w-4xl mx-auto animate-fade-in">
            <Card className="shadow-strong border-none bg-gradient-hero text-primary-foreground">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl font-bold mb-6">Our Commitment to You</h2>
                <p className="text-lg opacity-90 mb-6">
                  When you choose Map Flooring, you're choosing a partner dedicated to
                  bringing your vision to life. We don't just install floors—we create
                  beautiful spaces that you'll love for years to come.
                </p>
                <p className="text-lg opacity-90">
                  Every project receives our full attention, from initial consultation
                  through final installation. Your satisfaction isn't just our goal—it's
                  our guarantee.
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

export default About;

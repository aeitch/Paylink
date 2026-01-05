import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowRight, Users, Target, Zap, Award, Globe, Heart } from "lucide-react";

const About = () => {
  const team = [
    { name: "Tarek Ghobar", role: "Founder & CEO", bio: "Former payment exec with 15+ years in fintech." },
    { name: "Sarah Mitchell", role: "CTO", bio: "Built payment systems at scale for Fortune 500." },
    { name: "David Park", role: "Head of Product", bio: "Product leader from Stripe and Square." },
    { name: "Emily Rodriguez", role: "Head of Growth", bio: "Scaled multiple fintech startups to $100M+." },
  ];

  const values = [
    { icon: Zap, title: "Speed", description: "We believe payments should be instant. Every decision we make prioritizes speed and simplicity." },
    { icon: Users, title: "Customer First", description: "Our customers' success is our success. We obsess over making their lives easier." },
    { icon: Globe, title: "Global Access", description: "We're building infrastructure that works for everyone, everywhere in the world." },
    { icon: Heart, title: "Trust", description: "Security and reliability aren't features—they're the foundation of everything we do." },
  ];

  const milestones = [
    { year: "2020", event: "PayLink founded in San Francisco" },
    { year: "2021", event: "Reached 1,000 active merchants" },
    { year: "2022", event: "Processed $100M in payments" },
    { year: "2023", event: "Expanded to 50+ countries" },
    { year: "2024", event: "10,000+ merchants, $2.4B+ processed" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6">
              Making Payments{" "}
              <span className="text-gradient-primary">Simple for Everyone</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              We started PayLink with a simple mission: make it possible for anyone to accept 
              payments in 30 seconds, anywhere in the world.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Target className="w-4 h-4 text-primary" />
                <span className="text-sm text-muted-foreground">Our Mission</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
                Democratizing Payment Infrastructure
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                We believe every business, from a freelancer to a Fortune 500, deserves access 
                to the same powerful payment tools. That's why we built PayLink—to level the 
                playing field and make sophisticated payments accessible to all.
              </p>
              <p className="text-muted-foreground">
                Today, over 10,000 merchants in 50+ countries trust PayLink to power their 
                payments. We've processed over $2.4 billion, and we're just getting started.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "$2.4B+", label: "Payments Processed" },
                { value: "10,000+", label: "Active Merchants" },
                { value: "50+", label: "Countries" },
                { value: "99.99%", label: "Uptime" },
              ].map((stat, i) => (
                <div key={i} className="p-6 rounded-2xl bg-gradient-card border border-border text-center">
                  <p className="text-2xl lg:text-3xl font-heading font-bold text-gradient-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
              Our Values
            </h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide everything we do at PayLink.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
              Our Journey
            </h2>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
              
              {milestones.map((milestone, i) => (
                <div key={i} className="relative pl-12 pb-10 last:pb-0">
                  <div className="absolute left-0 w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-foreground">{milestone.year}</span>
                  </div>
                  <div className="pt-1">
                    <p className="font-medium text-foreground">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
              Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground">
              Meet the people building the future of payments.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {team.map((member, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-gradient-card border border-border hover:border-primary/30 transition-colors">
                <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary-foreground">
                  {member.name.charAt(0)}
                </div>
                <h3 className="font-heading font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-primary mb-2">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-primary opacity-90" />
            <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-20 text-center">
              <Award className="w-12 h-12 text-primary-foreground/80 mx-auto mb-6" />
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-6">
                Join Our Growing Team
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-xl mx-auto mb-10">
                We're always looking for talented people who share our mission. 
                Check out our open positions.
              </p>
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 text-lg px-8 h-14">
                View Careers
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;

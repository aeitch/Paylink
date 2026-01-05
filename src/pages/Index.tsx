import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Link as LinkIcon, 
  Smartphone, 
  Globe, 
  Zap, 
  Shield, 
  Clock,
  CreditCard,
  BarChart3,
  Users,
  CheckCircle,
  ChevronRight
} from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FeatureCard from "@/components/ui/FeatureCard";
import TestimonialCard from "@/components/ui/TestimonialCard";

const Index = () => {
  const features = [
    {
      icon: Zap,
      title: "30-Second Payment Links",
      description: "Generate secure, shareable payment links in just 30 seconds. No technical expertise required.",
    },
    {
      icon: Globe,
      title: "Global Payments",
      description: "Accept payments from customers worldwide with support for 135+ currencies and local payment methods.",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Create and manage payment links directly from your phone. Perfect for merchants on the go.",
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "PCI DSS Level 1 compliant with end-to-end encryption. Your transactions are always protected.",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Track payments, conversions, and revenue with powerful analytics and detailed reporting.",
    },
    {
      icon: CreditCard,
      title: "Multi-Payment Support",
      description: "Accept cards, bank transfers, digital wallets, and buy-now-pay-later options.",
    },
  ];

  const stats = [
    { value: "$2.4B+", label: "Payments Processed" },
    { value: "10,000+", label: "Active Merchants" },
    { value: "135+", label: "Currencies Supported" },
    { value: "99.99%", label: "Uptime Guarantee" },
  ];

  const testimonials = [
    {
      quote: "PayLink has completely transformed how we collect payments. The ability to generate links in seconds has been a game-changer for our merchant adoption.",
      author: "Tarek Ghobar",
      role: "Founder",
      company: "PayLink Solutions",
      rating: 5,
    },
    {
      quote: "We've seen a 40% increase in payment completion rates since switching to PayLink. The checkout experience is seamless.",
      author: "Sarah Chen",
      role: "CFO",
      company: "TechVentures",
      rating: 5,
    },
    {
      quote: "The mobile experience is incredible. I can create payment links while meeting clients and get paid instantly.",
      author: "Marcus Johnson",
      role: "Freelance Consultant",
      company: "Self-employed",
      rating: 5,
    },
  ];

  const trustedBy = [
    "TechCorp", "StartupX", "FinanceHub", "GlobalPay", "MerchantPro"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "2s" }} />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="text-sm text-muted-foreground">Now processing $2.4B+ annually</span>
            </div>
            
            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-heading font-bold text-foreground mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Payment Links in{" "}
              <span className="text-gradient-primary">30 Seconds</span>
            </h1>
            
            {/* Subheadline */}
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Generate secure, global payment links instantly from your phone. 
              Simplify payment collection for your business with PayLink.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <Link to="/dashboard">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity text-lg px-8 h-14 shadow-glow-primary">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/features">
                <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-border hover:bg-secondary">
                  See How It Works
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span>Free 14-day trial</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-accent" />
                <span>Cancel anytime</span>
              </div>
            </div>
          </div>

          {/* Hero Image/Mockup */}
          <div className="mt-16 lg:mt-24 max-w-5xl mx-auto animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-3xl" />
              
              {/* Dashboard Preview */}
              <div className="relative rounded-2xl border border-border bg-gradient-card overflow-hidden shadow-card">
                <div className="p-4 border-b border-border flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-accent/60" />
                  <div className="w-3 h-3 rounded-full bg-primary/60" />
                </div>
                <div className="p-8 lg:p-12">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {stats.slice(0, 3).map((stat, i) => (
                      <div key={i} className="p-6 rounded-xl bg-secondary/50 border border-border">
                        <p className="text-2xl lg:text-3xl font-heading font-bold text-foreground">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-xl bg-primary/10 border border-primary/20">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                        <LinkIcon className="w-5 h-5 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Payment Link Created</p>
                        <p className="text-sm text-muted-foreground">pay.link/invoice-2847</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-gradient-accent text-accent-foreground">
                      Copy Link
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 lg:py-24 border-y border-border bg-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl lg:text-5xl font-heading font-bold text-gradient-primary mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Everything You Need to{" "}
              <span className="text-gradient-primary">Get Paid</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              PayLink provides all the tools you need to create, share, and track payment links for your business.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {features.map((feature, i) => (
              <FeatureCard key={i} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Get Paid in{" "}
              <span className="text-gradient-accent">3 Simple Steps</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Creating and sharing payment links has never been easier.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Create Your Link",
                description: "Enter the payment amount and add an optional description. That's it!",
                icon: LinkIcon,
              },
              {
                step: "02",
                title: "Share Instantly",
                description: "Copy your unique payment link and share via SMS, email, or any messenger.",
                icon: Smartphone,
              },
              {
                step: "03",
                title: "Get Paid",
                description: "Your customer pays securely, and funds are deposited directly to your account.",
                icon: CreditCard,
              },
            ].map((item, i) => (
              <div key={i} className="relative text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-primary mb-6 shadow-glow-primary">
                  <item.icon className="w-10 h-10 text-primary-foreground" />
                </div>
                <span className="absolute -top-2 -right-2 lg:right-auto lg:left-1/2 lg:transform lg:-translate-x-1/2 text-6xl font-heading font-bold text-muted/30">
                  {item.step}
                </span>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-5xl font-heading font-bold text-foreground mb-6">
              Trusted by{" "}
              <span className="text-gradient-primary">10,000+ Merchants</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              See what our customers have to say about PayLink.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={i} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-primary opacity-90" />
            <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-10" />
            
            <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-24 text-center">
              <h2 className="text-3xl lg:text-5xl font-heading font-bold text-primary-foreground mb-6">
                Ready to Simplify Your Payments?
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-10">
                Join 10,000+ merchants who are already using PayLink to collect payments faster.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/dashboard">
                  <Button size="lg" className="bg-background text-foreground hover:bg-background/90 text-lg px-8 h-14">
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 h-14">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

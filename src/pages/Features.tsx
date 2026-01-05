import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FeatureCard from "@/components/ui/FeatureCard";
import {
  Zap,
  Link as LinkIcon,
  Globe,
  Smartphone,
  Shield,
  BarChart3,
  CreditCard,
  Clock,
  Users,
  RefreshCw,
  Bell,
  Lock,
  ArrowRight,
  CheckCircle,
} from "lucide-react";

const Features = () => {
  const mainFeatures = [
    {
      icon: Zap,
      title: "30-Second Link Creation",
      description: "Generate payment links instantly. Enter the amount, add a description, and share. It's that simple.",
    },
    {
      icon: Globe,
      title: "135+ Currencies Supported",
      description: "Accept payments from anywhere in the world with automatic currency conversion and local payment methods.",
    },
    {
      icon: Smartphone,
      title: "Mobile-First Experience",
      description: "Our responsive design works flawlessly on any device. Create and manage links from your phone.",
    },
    {
      icon: Shield,
      title: "Bank-Level Security",
      description: "PCI DSS Level 1 certified with 256-bit encryption. Your data and transactions are always protected.",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Track every click, conversion, and payment with detailed dashboards and exportable reports.",
    },
    {
      icon: CreditCard,
      title: "All Payment Methods",
      description: "Accept credit cards, debit cards, bank transfers, digital wallets, and BNPL solutions.",
    },
  ];

  const additionalFeatures = [
    { icon: Clock, title: "Instant Notifications", description: "Get notified the moment a payment is received." },
    { icon: Users, title: "Team Collaboration", description: "Invite team members with custom permissions." },
    { icon: RefreshCw, title: "Recurring Payments", description: "Set up subscriptions and recurring billing." },
    { icon: Bell, title: "Payment Reminders", description: "Automated reminders for unpaid invoices." },
    { icon: Lock, title: "Fraud Protection", description: "AI-powered fraud detection keeps you safe." },
    { icon: LinkIcon, title: "Custom Branding", description: "Add your logo and brand colors to checkout." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 lg:pt-32 pb-16 lg:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm text-muted-foreground">Powerful Features</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-foreground mb-6">
              Everything You Need to{" "}
              <span className="text-gradient-primary">Accept Payments</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
              PayLink provides a complete payment infrastructure with all the tools and features 
              you need to grow your business globally.
            </p>

            <Link to="/dashboard">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8 h-14 shadow-glow-primary">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {mainFeatures.map((feature, i) => (
              <FeatureCard key={i} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlight */}
      <section className="py-16 lg:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
                Create Links Faster Than Ever{" "}
                <span className="text-gradient-accent">on Any Device</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Our mobile-first design means you can create and manage payment links 
                from anywhere. Whether you're at your desk or meeting a client, 
                PayLink is always ready.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Works on iOS, Android, and all browsers",
                  "Offline mode for creating links without internet",
                  "Push notifications for instant payment alerts",
                  "Touch ID and Face ID support for security",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/dashboard">
                <Button className="bg-gradient-primary hover:opacity-90">
                  Try It Now
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-3xl" />
              <div className="relative rounded-2xl border border-border bg-gradient-card p-8 shadow-card">
                <div className="aspect-[4/3] bg-secondary/50 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Smartphone className="w-16 h-16 text-primary mx-auto mb-4" />
                    <p className="text-muted-foreground">Mobile-first payment creation</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-6">
              And So Much More
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover all the features that make PayLink the best choice for payment links.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {additionalFeatures.map((feature, i) => (
              <div key={i} className="p-6 rounded-xl bg-gradient-card border border-border hover:border-primary/30 transition-colors">
                <feature.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-heading font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-primary opacity-90" />
            <div className="relative z-10 px-8 py-16 lg:px-16 lg:py-24 text-center">
              <h2 className="text-3xl lg:text-4xl font-heading font-bold text-primary-foreground mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-primary-foreground/80 max-w-xl mx-auto mb-10">
                Join thousands of merchants using PayLink to collect payments faster.
              </p>
              <Link to="/dashboard">
                <Button size="lg" className="bg-background text-foreground hover:bg-background/90 text-lg px-8 h-14">
                  Start Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Features;

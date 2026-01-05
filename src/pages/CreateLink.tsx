import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Zap,
  ArrowLeft,
  Link as LinkIcon,
  Copy,
  CheckCircle,
  DollarSign,
  Calendar,
  Globe,
  Shield,
  Share2,
  Mail,
  MessageSquare,
  QrCode,
} from "lucide-react";
import { toast } from "sonner";

const CreateLink = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isCreating, setIsCreating] = useState(false);
  const [linkCreated, setLinkCreated] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");

  const [formData, setFormData] = useState({
    amount: "",
    currency: "USD",
    description: "",
    customerName: "",
    customerEmail: "",
    expiresIn: "never",
    allowPartialPayments: false,
    collectAddress: false,
    collectPhone: false,
  });

  const currencies = [
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "GBP", symbol: "£", name: "British Pound" },
    { code: "CAD", symbol: "$", name: "Canadian Dollar" },
    { code: "AUD", symbol: "$", name: "Australian Dollar" },
    { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  ];

  const handleCreateLink = async () => {
    setIsCreating(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Generate a random link
    const randomId = Math.random().toString(36).substring(2, 8);
    setGeneratedLink(`pay.link/${randomId}`);
    setLinkCreated(true);
    setIsCreating(false);
    toast.success("Payment link created successfully!");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`https://${generatedLink}`);
    toast.success("Link copied to clipboard!");
  };

  const getCurrencySymbol = () => {
    return currencies.find((c) => c.code === formData.currency)?.symbol || "$";
  };

  if (linkCreated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          {/* Success State */}
          <div className="text-center mb-8 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-accent" />
            </div>
            <h1 className="text-2xl lg:text-3xl font-heading font-bold text-foreground mb-2">
              Payment Link Created!
            </h1>
            <p className="text-muted-foreground">
              Your payment link is ready to share.
            </p>
          </div>

          {/* Link Card */}
          <div className="rounded-2xl bg-gradient-card border border-border p-6 mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-center justify-between p-4 rounded-xl bg-primary/10 border border-primary/20 mb-6">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                  <LinkIcon className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-foreground truncate">{generatedLink}</p>
                  <p className="text-sm text-muted-foreground">
                    {getCurrencySymbol()}{formData.amount} {formData.currency}
                  </p>
                </div>
              </div>
              <Button onClick={copyToClipboard} size="sm" className="bg-gradient-primary flex-shrink-0">
                <Copy className="w-4 h-4" />
              </Button>
            </div>

            {/* Share Options */}
            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">Share via:</p>
              <div className="grid grid-cols-4 gap-3">
                {[
                  { icon: Mail, label: "Email", color: "hover:bg-primary/10 hover:text-primary" },
                  { icon: MessageSquare, label: "SMS", color: "hover:bg-accent/10 hover:text-accent" },
                  { icon: Share2, label: "Share", color: "hover:bg-primary/10 hover:text-primary" },
                  { icon: QrCode, label: "QR Code", color: "hover:bg-accent/10 hover:text-accent" },
                ].map((option) => (
                  <button
                    key={option.label}
                    className={`flex flex-col items-center gap-2 p-4 rounded-xl bg-secondary transition-colors ${option.color}`}
                  >
                    <option.icon className="w-5 h-5" />
                    <span className="text-xs">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setLinkCreated(false);
                setFormData({
                  amount: "",
                  currency: "USD",
                  description: "",
                  customerName: "",
                  customerEmail: "",
                  expiresIn: "never",
                  allowPartialPayments: false,
                  collectAddress: false,
                  collectPhone: false,
                });
              }}
            >
              Create Another Link
            </Button>
            <Link to="/dashboard" className="flex-1">
              <Button className="w-full bg-gradient-primary hover:opacity-90">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link
                to="/dashboard"
                className="p-2 rounded-lg hover:bg-secondary transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-muted-foreground" />
              </Link>
              <div>
                <h1 className="font-heading font-semibold text-foreground">Create Payment Link</h1>
                <p className="text-sm text-muted-foreground">Step {step} of 2</p>
              </div>
            </div>
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
            </Link>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 lg:px-8 py-8 lg:py-12">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
              <div className={`flex items-center gap-2 ${step >= 1 ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 1 ? "bg-gradient-primary text-primary-foreground" : "bg-secondary"}`}>
                  1
                </div>
                <span className="hidden sm:inline text-sm font-medium">Payment Details</span>
              </div>
              <div className={`flex-1 h-1 rounded-full ${step >= 2 ? "bg-primary" : "bg-border"}`} />
              <div className={`flex items-center gap-2 ${step >= 2 ? "text-primary" : "text-muted-foreground"}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 2 ? "bg-gradient-primary text-primary-foreground" : "bg-secondary"}`}>
                  2
                </div>
                <span className="hidden sm:inline text-sm font-medium">Options</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl bg-gradient-card border border-border p-6 lg:p-8">
            {step === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-foreground">Payment Amount</Label>
                  <div className="flex gap-3">
                    <Select
                      value={formData.currency}
                      onValueChange={(value) => setFormData({ ...formData, currency: value })}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {currencies.map((currency) => (
                          <SelectItem key={currency.code} value={currency.code}>
                            {currency.symbol} {currency.code}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <div className="relative flex-1">
                      <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="amount"
                        type="number"
                        placeholder="0.00"
                        className="pl-9 text-lg"
                        value={formData.amount}
                        onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-foreground">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="What is this payment for?"
                    className="resize-none"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName" className="text-foreground">Customer Name (Optional)</Label>
                    <Input
                      id="customerName"
                      placeholder="John Smith"
                      value={formData.customerName}
                      onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="customerEmail" className="text-foreground">Customer Email (Optional)</Label>
                    <Input
                      id="customerEmail"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.customerEmail}
                      onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                    />
                  </div>
                </div>

                <Button
                  onClick={() => setStep(2)}
                  disabled={!formData.amount}
                  className="w-full bg-gradient-primary hover:opacity-90 h-12"
                >
                  Continue
                </Button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="space-y-2">
                  <Label className="text-foreground">Link Expiration</Label>
                  <Select
                    value={formData.expiresIn}
                    onValueChange={(value) => setFormData({ ...formData, expiresIn: value })}
                  >
                    <SelectTrigger>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="never">Never expires</SelectItem>
                      <SelectItem value="1d">1 day</SelectItem>
                      <SelectItem value="7d">7 days</SelectItem>
                      <SelectItem value="30d">30 days</SelectItem>
                      <SelectItem value="90d">90 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-4">
                  <Label className="text-foreground">Additional Options</Label>
                  
                  <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
                    <div className="flex items-center gap-3">
                      <DollarSign className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground text-sm">Allow Partial Payments</p>
                        <p className="text-xs text-muted-foreground">Let customers pay any amount</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.allowPartialPayments}
                      onCheckedChange={(checked) => setFormData({ ...formData, allowPartialPayments: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground text-sm">Collect Shipping Address</p>
                        <p className="text-xs text-muted-foreground">Ask for customer's address</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.collectAddress}
                      onCheckedChange={(checked) => setFormData({ ...formData, collectAddress: checked })}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 border border-border">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium text-foreground text-sm">Collect Phone Number</p>
                        <p className="text-xs text-muted-foreground">Ask for customer's phone</p>
                      </div>
                    </div>
                    <Switch
                      checked={formData.collectPhone}
                      onCheckedChange={(checked) => setFormData({ ...formData, collectPhone: checked })}
                    />
                  </div>
                </div>

                {/* Summary */}
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <p className="text-sm font-medium text-foreground mb-2">Payment Summary</p>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="text-lg font-heading font-bold text-foreground">
                      {getCurrencySymbol()}{formData.amount || "0.00"} {formData.currency}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1 h-12"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleCreateLink}
                    disabled={isCreating}
                    className="flex-1 bg-gradient-primary hover:opacity-90 h-12"
                  >
                    {isCreating ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        Creating...
                      </div>
                    ) : (
                      <>
                        <LinkIcon className="w-5 h-5 mr-2" />
                        Create Link
                      </>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Security Note */}
          <div className="flex items-center gap-3 mt-6 p-4 rounded-xl bg-accent/5 border border-accent/20">
            <Shield className="w-5 h-5 text-accent flex-shrink-0" />
            <p className="text-sm text-muted-foreground">
              Your payment links are secured with bank-level encryption and are PCI DSS Level 1 compliant.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CreateLink;

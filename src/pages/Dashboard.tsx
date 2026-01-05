import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import StatsCard from "@/components/ui/StatsCard";
import {
  Zap,
  Link as LinkIcon,
  Plus,
  Search,
  DollarSign,
  TrendingUp,
  Users,
  Clock,
  Copy,
  ExternalLink,
  MoreHorizontal,
  Filter,
  Download,
  Bell,
  Settings,
  ChevronDown,
  Eye,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";

interface PaymentLink {
  id: string;
  name: string;
  amount: number;
  currency: string;
  status: "active" | "expired" | "paid";
  clicks: number;
  created: string;
  url: string;
}

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const stats = [
    { icon: DollarSign, value: "$12,847", label: "Total Revenue", trend: { value: "12.5%", positive: true } },
    { icon: LinkIcon, value: "48", label: "Active Links", trend: { value: "8", positive: true } },
    { icon: Users, value: "1,284", label: "Total Customers", trend: { value: "23%", positive: true } },
    { icon: TrendingUp, value: "68%", label: "Conversion Rate", trend: { value: "5.2%", positive: true } },
  ];

  const recentPayments = [
    { id: "1", customer: "John Smith", amount: 250, status: "completed", date: "2 min ago" },
    { id: "2", customer: "Sarah Chen", amount: 1500, status: "completed", date: "15 min ago" },
    { id: "3", customer: "Mike Johnson", amount: 89, status: "pending", date: "1 hour ago" },
    { id: "4", customer: "Emily Davis", amount: 450, status: "completed", date: "3 hours ago" },
    { id: "5", customer: "Alex Wilson", amount: 2100, status: "completed", date: "5 hours ago" },
  ];

  const paymentLinks: PaymentLink[] = [
    { id: "1", name: "Premium Subscription", amount: 99, currency: "USD", status: "active", clicks: 234, created: "2024-01-15", url: "pay.link/prem-sub" },
    { id: "2", name: "Consultation Fee", amount: 150, currency: "USD", status: "active", clicks: 89, created: "2024-01-14", url: "pay.link/consult" },
    { id: "3", name: "Product Purchase", amount: 299, currency: "USD", status: "paid", clicks: 567, created: "2024-01-12", url: "pay.link/product" },
    { id: "4", name: "Service Booking", amount: 75, currency: "USD", status: "active", clicks: 45, created: "2024-01-10", url: "pay.link/booking" },
    { id: "5", name: "Event Ticket", amount: 50, currency: "USD", status: "expired", clicks: 1203, created: "2024-01-05", url: "pay.link/event" },
  ];

  const copyToClipboard = (url: string) => {
    navigator.clipboard.writeText(`https://${url}`);
    toast.success("Link copied to clipboard!");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-accent/10 text-accent";
      case "paid":
      case "completed":
        return "bg-primary/10 text-primary";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500";
      case "expired":
        return "bg-muted text-muted-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar border-r border-sidebar-border hidden lg:block">
        <div className="p-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-heading font-bold text-sidebar-foreground">
              Pay<span className="text-gradient-primary">link</span>
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="space-y-2">
            {[
              { icon: DollarSign, label: "Dashboard", href: "/dashboard", active: true },
              { icon: LinkIcon, label: "Payment Links", href: "/dashboard", active: false },
              { icon: Users, label: "Customers", href: "/dashboard", active: false },
              { icon: TrendingUp, label: "Analytics", href: "/dashboard", active: false },
              { icon: Settings, label: "Settings", href: "/dashboard", active: false },
            ].map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  item.active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom CTA */}
        <div className="absolute bottom-6 left-6 right-6">
          <Link to="/create-link">
            <Button className="w-full bg-gradient-primary hover:opacity-90">
              <Plus className="w-5 h-5 mr-2" />
              New Payment Link
            </Button>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border">
          <div className="flex items-center justify-between h-16 px-6">
            {/* Mobile Logo */}
            <Link to="/" className="flex items-center gap-2 lg:hidden">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
            </Link>

            {/* Search */}
            <div className="hidden md:flex items-center flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search payments, links, customers..."
                  className="pl-10 bg-secondary border-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
              </button>
              <div className="w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                T
              </div>
            </div>
          </div>
        </header>

        <div className="p-6 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl lg:text-3xl font-heading font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">Welcome back! Here's what's happening with your payments.</p>
            </div>
            <Link to="/create-link">
              <Button className="bg-gradient-primary hover:opacity-90 shadow-glow-primary">
                <Plus className="w-5 h-5 mr-2" />
                Create Payment Link
              </Button>
            </Link>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
            {stats.map((stat, i) => (
              <StatsCard key={i} {...stat} />
            ))}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Payment Links Table */}
            <div className="lg:col-span-2 rounded-2xl bg-gradient-card border border-border overflow-hidden">
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h2 className="text-lg font-heading font-semibold text-foreground">Payment Links</h2>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Name</th>
                      <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Amount</th>
                      <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Status</th>
                      <th className="text-left text-sm font-medium text-muted-foreground px-6 py-4">Clicks</th>
                      <th className="text-right text-sm font-medium text-muted-foreground px-6 py-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paymentLinks.map((link) => (
                      <tr key={link.id} className="border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-foreground">{link.name}</p>
                            <p className="text-sm text-muted-foreground">{link.url}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-medium text-foreground">${link.amount}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(link.status)}`}>
                            {link.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-muted-foreground">{link.clicks}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => copyToClipboard(link.url)}
                              className="p-2 rounded-lg hover:bg-secondary transition-colors"
                            >
                              <Copy className="w-4 h-4 text-muted-foreground" />
                            </button>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
                                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                </button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="w-4 h-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <ExternalLink className="w-4 h-4 mr-2" />
                                  Open Link
                                </DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Payments */}
            <div className="rounded-2xl bg-gradient-card border border-border">
              <div className="p-6 border-b border-border">
                <h2 className="text-lg font-heading font-semibold text-foreground">Recent Payments</h2>
              </div>
              <div className="p-4">
                <div className="space-y-4">
                  {recentPayments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-secondary/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="text-sm font-medium text-primary">{payment.customer.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-medium text-foreground text-sm">{payment.customer}</p>
                          <p className="text-xs text-muted-foreground">{payment.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-foreground text-sm">${payment.amount}</p>
                        <span className={`text-xs capitalize ${getStatusColor(payment.status)}`}>
                          {payment.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="ghost" className="w-full mt-4 text-muted-foreground">
                  View All Payments
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

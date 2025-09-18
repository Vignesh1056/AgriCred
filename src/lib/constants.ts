import {
  LayoutDashboard,
  Users,
  Warehouse,
  LineChart,
  Settings,
  ShieldCheck,
  Landmark,
  Package,
  QrCode,
  CreditCard,
  BarChart2,
  ListOrdered,
  ShoppingCart,
  Heart,
  MessageSquare,
  LifeBuoy,
  FileText,
  Building,
  UserCheck
} from "lucide-react";

export const ROLES = {
  CONSUMER: "Consumer",
  FARMER: "Farmer",
  FPO: "FPO",
  GOVERNMENT: "Government",
} as const;

export const navLinks = [
  { href: "/marketplace", label: "Marketplace" },
  { href: "/about", label: "About" },
  { href: "/#featured-farmers", label: "Farmers" },
];

export const consumerDashboardLinks = [
  { href: "/consumer/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/consumer/orders", label: "Orders", icon: ListOrdered },
  { href: "/consumer/cart", label: "Cart", icon: ShoppingCart },
  { href: "/consumer/saved", label: "Saved Items", icon: Heart },
  { href: "/consumer/verify", label: "Traceability", icon: QrCode },
  { href: "/consumer/messages", label: "Messages", icon: MessageSquare },
  { href: "/consumer/support", label: "Support", icon: LifeBuoy },
  { href: "/consumer/profile", label: "Profile", icon: Settings },
];

export const farmerDashboardLinks = [
  { href: "/farmer/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/farmer/batches", label: "My Batches", icon: Package },
  { href: "/farmer/qr", label: "Generate QR", icon: QrCode },
  { href: "/farmer/sales", label: "Sales", icon: LineChart },
  { href: "/farmer/payments", label: "Payments", icon: CreditCard },
  { href: "/farmer/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/farmer/profile", label: "Profile", icon: Settings },
];

export const fpoDashboardLinks = [
  { href: "/fpo/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/fpo/farmers", label: "Farmers", icon: Users },
  { href: "/fpo/batches", label: "Batches", icon: Package },
  { href: "/fpo/approvals", label: "Approvals", icon: UserCheck },
  { href: "/fpo/pricing", label: "Pricing", icon: LineChart },
  { href: "/fpo/transactions", label: "Transactions", icon: Landmark },
  { href: "/fpo/reports", label: "Reports", icon: FileText },
  { href: "/fpo/profile", label: "Profile", icon: Settings },
];

export const govDashboardLinks = [
  { href: "/gov/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/gov/fpos", label: "FPOs", icon: Building },
  { href: "/gov/farmers", label: "Farmers", icon: Users },
  { href: "/gov/statistics", label: "Crop Statistics", icon: BarChart2 },
  { href: "/gov/compliance", label: "Compliance", icon: ShieldCheck },
  { href: "/gov/audit", label: "Blockchain Audit", icon: QrCode },
  { href: "/gov/profile", label: "Profile", icon: Settings },
];

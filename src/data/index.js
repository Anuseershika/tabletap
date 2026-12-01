export const features = [
  {
    id: "fast-billing",
    icon: "⚡",
    title: "Fast Billing",
    description:
      "Generate GST-compliant bills in under 5 seconds. Supports split bills, discounts, and custom charges out of the box.",
  },
  {
    id: "table-management",
    icon: "🪑",
    title: "Table Management",
    description:
      "Visual floor map with real-time occupancy status. Merge, split, and transfer tables without losing order history.",
  },
  {
    id: "inventory",
    icon: "📦",
    title: "Inventory Control",
    description:
      "Auto-deduct ingredients on every order. Set low-stock alerts and get daily consumption reports sent to your inbox.",
  },
  {
    id: "payments",
    icon: "💳",
    title: "UPI & Card Payments",
    description:
      "Accept UPI, credit/debit cards, wallets, and cash from a single screen. Instant settlement with zero transaction fees.",
  },
  {
    id: "reports",
    icon: "📊",
    title: "Reports & Analytics",
    description:
      "Daily, weekly, and monthly P&L dashboards. Identify your bestsellers, peak hours, and staff performance trends.",
  },
  {
    id: "offline",
    icon: "📡",
    title: "Offline Mode",
    description:
      "Keep taking orders even when the internet drops. All data syncs automatically the moment connectivity returns.",
  },
];

export const pricingPlans = [
  {
    id: "mini",
    name: "Mini",
    price: 1499,
    period: "month",
    description: "Perfect for small cafés and food stalls.",
    features: [
      "1 billing terminal",
      "Up to 20 tables",
      "Basic inventory",
      "Email support",
      "1 year data retention",
    ],
    highlighted: false,
  },
  {
    id: "standard",
    name: "Standard",
    price: 3999,
    period: "month",
    description: "The sweet spot for growing restaurants.",
    features: [
      "3 billing terminals",
      "Unlimited tables",
      "Full inventory + alerts",
      "UPI & card payments",
      "Priority support",
      "3 year data retention",
    ],
    highlighted: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: 7999,
    period: "month",
    description: "Built for multi-outlet chains.",
    features: [
      "Unlimited terminals",
      "Multi-outlet dashboard",
      "Advanced analytics",
      "Dedicated account manager",
      "API access",
      "Unlimited data retention",
    ],
    highlighted: false,
  },
];

export const addOns = [
  {
    id: "thermal-printer",
    name: "Thermal Printer",
    description: "80mm Bluetooth thermal receipt printer, plug-and-play.",
    price: 4500,
    image: "🖨️",
  },
  {
    id: "barcode-scanner",
    name: "Barcode Scanner",
    description: "USB 1D/2D barcode scanner for fast product lookup.",
    price: 2200,
    image: "🔍",
  },
  {
    id: "cash-drawer",
    name: "Cash Drawer",
    description: "Heavy-duty RJ11 cash drawer, auto-opens on billing.",
    price: 3800,
    image: "🗄️",
  },
];

export const testimonials = [
  {
    id: "t1",
    quote:
      "TableTap cut our billing time by 60%. Our waitstaff now spend more time with guests instead of fumbling with the old system.",
    author: "Priya Nair",
    role: "Owner, Spice Garden, Kochi",
  },
  {
    id: "t2",
    quote:
      "The offline mode saved us during a power outage on a busy Saturday night. We didn't miss a single order.",
    author: "Rahul Mehta",
    role: "F&B Manager, The Urban Dhaba, Mumbai",
  },
  {
    id: "t3",
    quote:
      "Switching from our old POS to TableTap took less than a day. The onboarding team was exceptional.",
    author: "Ananya Krishnan",
    role: "Co-founder, Brew & Bites Chain, Bengaluru",
  },
];

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const STORE_CONFIG = {
  name: "Saravana MegaMart",
  upiId: "saravana.megamart@ybl",
  address: "No. 42, Ranganathan Street, T. Nagar, Chennai - 600017",
  phone: "+91 44 2434 5678",
  gst: "33AABCS1234F1Z5",
  weightTolerance: 0.05, // ±5%
  currency: "₹",
};

export const CATEGORIES = [
  "Groceries",
  "Fresh Produce",
  "Dairy & Beverages",
  "Snacks",
  "Household",
  "Personal Care",
  "Clothing",
  "Electronics",
] as const;

export const NAV_ITEMS_CUSTOMER = [
  { label: "Home", path: "/" },
  { label: "Scan", path: "/scan" },
  { label: "Cart", path: "/cart" },
  { label: "My Bills", path: "/bills" },
] as const;

export const NAV_ITEMS_STORE = [
  { label: "Verify", path: "/store/verify" },
  { label: "Alerts", path: "/store/alerts" },
  { label: "History", path: "/store/history" },
] as const;

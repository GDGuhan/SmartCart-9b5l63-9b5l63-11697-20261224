export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  weight: number; // in grams
  unit: "piece" | "kg" | "g" | "pack" | "bottle" | "box";
  qrCode: string;
  image: string;
  description: string;
  sku: string;
}

export type ProductCategory =
  | "Groceries"
  | "Fresh Produce"
  | "Dairy & Beverages"
  | "Snacks"
  | "Household"
  | "Personal Care"
  | "Clothing"
  | "Electronics";

export interface CartItem {
  product: Product;
  quantity: number;
  totalWeight: number; // in grams
  totalPrice: number;
}

export interface Bill {
  id: string;
  items: CartItem[];
  totalAmount: number;
  totalDeclaredWeight: number; // in grams
  storeUpiId: string;
  storeName: string;
  paymentStatus: "pending" | "paid" | "verified" | "flagged";
  createdAt: string;
  hmacSignature: string;
  customerName: string;
  customerPhone: string;
}

export interface VerificationResult {
  billId: string;
  declaredWeight: number;
  actualWeight: number;
  tolerance: number;
  percentDiff: number;
  status: "pass" | "fail" | "pending";
  verifiedAt: string;
  verifiedBy: string;
}

export interface AlertRecord {
  id: string;
  billId: string;
  customerName: string;
  declaredWeight: number;
  actualWeight: number;
  percentDiff: number;
  status: "unresolved" | "resolved" | "escalated";
  createdAt: string;
  resolvedAt?: string;
  notes?: string;
}

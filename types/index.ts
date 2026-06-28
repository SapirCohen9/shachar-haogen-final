export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  imageUrl?: string;
  volume?: string;
  color?: string;
  recommended?: boolean;
};

export type CartItem = Product & { qty: number };
export type OrderStatus = 'ממתין לתשלום' | 'שולם' | 'הוזמן' | 'בטיפול' | 'יצא למשלוח' | 'הושלם' | 'בוטל';
export type DeliveryType = 'איסוף עצמי מהחנות' | 'משלוח';

export type Customer = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
};

export type Order = {
  id: string;
  customer: Customer;
  deliveryType: DeliveryType;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
  statusHistory: { status: OrderStatus; date: string }[];
  paymentProvider?: 'PayPal.me' | 'PayPal Demo';
  paymentStatus?: 'paid' | 'pending' | 'failed';
};

export type PaymentDraft = {
  draftId: string;
  form: Customer;
  delivery: DeliveryType;
  cart: CartItem[];
  total: number;
  createdAt: string;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  createdAt: string;
  avatar?: string;
  role?: string;
};

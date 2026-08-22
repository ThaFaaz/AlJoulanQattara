export type CategoryId = 
  | "all"
  | "mathafi_wraps"
  | "burgers"
  | "clubs"
  | "snacks_fries"
  | "juices"
  | "karak_hot";

export interface MenuItem {
  id: string;
  nameEn: string;
  nameAr: string;
  category: CategoryId;
  price: number; // in AED
  calories?: number;
  descriptionEn: string;
  descriptionAr: string;
  image?: string;
  popular?: boolean;
  spicy?: boolean;
  isVegetarian?: boolean;
  breadOptions?: string[];
  options?: {
    name: string;
    extraPrice: number;
  }[];
}

export interface CartItem {
  cartItemId: string;
  item: MenuItem;
  quantity: number;
  selectedBread?: string;
  selectedOptions: string[];
  spiceLevel?: 'Mild' | 'Medium' | 'Extra Spicy' | 'None';
  specialNotes?: string;
  itemTotal: number;
}

export type OrderType = 'car_service' | 'takeaway' | 'dine_in' | 'delivery';

export interface CarDetails {
  plateNumber: string;
  emirateCode: string; // Abu Dhabi, Dubai, Sharjah, etc.
  carModel: string;
  carColor: string;
  spotNumber?: string;
}

export interface CustomerOrder {
  id: string;
  customerName: string;
  phone: string;
  orderType: OrderType;
  carDetails?: CarDetails;
  deliveryAddress?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  notes?: string;
  createdAt: string;
}

export interface BranchInfo {
  nameEn: string;
  nameAr: string;
  addressEn: string;
  addressAr: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  phone: string;
  whatsapp: string;
  googleMapsUrl: string;
  hoursEn: string;
  hoursAr: string;
  isOpenNow: boolean;
  deliveryAreas: string[];
}

export interface User {
  _id: string;
  username: string;
  email: string;
  role: 'admin' | 'dept-head' | 'staff' | 'viewer';
  fullName: string;
  department?: string;
  phoneNumber?: string;
}

export interface AuthResponse {
  _id: string;
  username: string;
  email: string;
  role: 'admin' | 'dept-head' | 'staff' | 'viewer';
  token: string;
}

export interface Department {
  _id: string;
  name: string;
  code: string;
  headOfDepartment?: User;
  location?: string;
  budget?: number;
  contactEmail?: string;
}

export interface Asset {
  _id: string;
  assetTag: string;
  name: string;
  description?: string;
  category: 'computer' | 'projector' | 'lab-equipment' | 'furniture' | 'vehicle' | 'other';
  serialNumber?: string;
  manufacturer?: string;
  model?: string;
  purchaseDate?: string;
  purchaseCost?: number;
  vendor?: string;
  warrantyExpiry?: string;
  department: Department | string;
  location?: string;
  assignedTo?: User | string;
  status: 'available' | 'checked-out' | 'in-maintenance' | 'damaged' | 'disposed';
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  currentCheckout?: {
    user: User | string;
    checkoutDate: string;
    expectedReturnDate?: string;
    purpose?: string;
  };
  imageUrl?: string;
  qrCode?: string;
  notes?: string;
}

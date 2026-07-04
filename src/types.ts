export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  specs: string[];
  price: number;
  image: string;
  rating: number;
  featured?: boolean;
  stock: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface ServiceBooking {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  serviceType: string;
  preferredDate: string;
  message: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
  createdAt: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: 'Unread' | 'Read' | 'Resolved';
  createdAt: string;
}

export interface AdminLog {
  id: string;
  username: string;
  loginTime: string;
  status: 'Success' | 'Failed';
  ipAddress: string;
}

export interface AdminUser {
  id: string;
  username: string;
  role: 'Owner' | 'Admin' | 'Support';
  status: 'Active' | 'Inactive';
  lastActive: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'client' | 'barber' | 'admin';
  bonusPoints: number;
  avatar?: string;
  createdAt: string;
}

export interface Barber {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewsCount: number;
  avatar: string;
  bio: string;
  experienceYears: number;
  skills: string[];
}

export interface Service {
  id: string;
  name: string;
  category: 'haircut' | 'beard' | 'combo' | 'spa';
  price: number;
  duration: number; // in minutes
  description: string;
}

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  barberId: string;
  barberName: string;
  serviceId: string;
  serviceName: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:MM
  price: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  bonusUsed?: number;
  bonusEarned?: number;
  review?: {
    rating: number;
    text: string;
    date: string;
  };
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  barberId: string;
  barberName: string;
  likes: number;
  likedByUserIds: string[];
}

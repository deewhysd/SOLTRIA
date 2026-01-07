
export type BookingStatus = 'pending' | 'completed';

export interface Booking {
  id: string;
  name: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
  status: BookingStatus;
  createdAt: number;
}

export interface ServiceCard {
  id: string;
  title: string;
  duration: string;
  description: string;
  icon: string;
}

export type ViewState = 'main' | 'admin';

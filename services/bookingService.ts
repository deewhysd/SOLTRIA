
import { Booking, BookingStatus } from '../types';
import { STORAGE_KEY } from '../constants.tsx';

export const getBookings = (): Booking[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Error parsing bookings', e);
    return [];
  }
};

export const saveBooking = (bookingData: Omit<Booking, 'id' | 'status' | 'createdAt'>): Booking => {
  const bookings = getBookings();
  const newBooking: Booking = {
    ...bookingData,
    id: Math.random().toString(36).substr(2, 9),
    status: 'pending',
    createdAt: Date.now()
  };
  const updated = [newBooking, ...bookings];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newBooking;
};

export const deleteBooking = (id: string): void => {
  const bookings = getBookings();
  const updated = bookings.filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const updateBookingStatus = (id: string, status: BookingStatus): void => {
  const bookings = getBookings();
  const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

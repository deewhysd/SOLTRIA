
import React from 'react';
import { ServiceCard } from './types';

export const SERVICES: ServiceCard[] = [
  {
    id: 'consultation',
    title: '30-Minute Consultation',
    duration: '30m',
    description: 'A quick introductory call to discuss your needs and project scope.',
    icon: '⚡'
  },
  {
    id: 'strategy',
    title: '60-Minute Strategy',
    duration: '60m',
    description: 'In-depth session to align on long-term goals and execution plans.',
    icon: '🎯'
  },
  {
    id: 'creative',
    title: 'Creative Review',
    duration: '45m',
    description: 'Expert feedback on your designs, copy, or product prototypes.',
    icon: '🎨'
  }
];

export const STORAGE_KEY = 'slotra_bookings';

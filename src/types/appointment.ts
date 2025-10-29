export interface Appointment {
  id: string;
  condition: string;
  symptoms: string[];
  date: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  prescriptionFile?: string;
  createdAt: Date;
} 
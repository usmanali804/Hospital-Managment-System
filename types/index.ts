export interface User {
  id: string;
  name: string;
  email: string;
  role: 'doctor' | 'nurse' | 'admin' | 'patient';
  department?: string;
  specialization?: string;
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  bloodType: string;
  allergies: string[];
  chronicConditions: string[];
  admissionDate?: string;
  roomNumber?: string;
  doctorId?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  duration: number;
  type: 'consultation' | 'checkup' | 'surgery' | 'therapy';
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  notes?: string;
  symptoms?: string[];
}

export interface Room {
  id: string;
  number: string;
  type: 'general' | 'icu' | 'emergency' | 'surgery' | 'maternity';
  capacity: number;
  occupied: number;
  status: 'available' | 'occupied' | 'maintenance' | 'reserved';
  patientIds: string[];
  equipment: string[];
}

export interface Prescription {
  id: string;
  patientId: string;
  doctorId: string;
  medications: {
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
    instructions: string;
  }[];
  date: string;
  status: 'active' | 'completed' | 'cancelled';
}

export interface Bill {
  id: string;
  patientId: string;
  amount: number;
  description: string;
  date: string;
  status: 'pending' | 'paid' | 'overdue';
  items: {
    description: string;
    quantity: number;
    unitPrice: number;
    total: number;
  }[];
}

export interface EmergencyAlert {
  id: string;
  type: 'code-red' | 'code-blue' | 'fire' | 'security' | 'missing-patient';
  location: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  timestamp: string;
  status: 'active' | 'resolved';
  respondedBy?: string[];
}
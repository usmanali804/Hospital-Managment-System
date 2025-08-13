import React, { createContext, useContext, useState } from 'react';
import { Patient, Appointment, Room, Prescription, Bill, EmergencyAlert } from '@/types';

interface DataContextType {
  patients: Patient[];
  appointments: Appointment[];
  rooms: Room[];
  prescriptions: Prescription[];
  bills: Bill[];
  emergencyAlerts: EmergencyAlert[];
  addPatient: (patient: Omit<Patient, 'id'>) => void;
  updatePatient: (id: string, patient: Partial<Patient>) => void;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
  updateAppointment: (id: string, appointment: Partial<Appointment>) => void;
  addEmergencyAlert: (alert: Omit<EmergencyAlert, 'id' | 'timestamp'>) => void;
  resolveEmergencyAlert: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [patients, setPatients] = useState<Patient[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1 555-0123',
      dateOfBirth: '1985-03-15',
      gender: 'male',
      address: '123 Main St, City, State 12345',
      emergencyContact: {
        name: 'Jane Doe',
        phone: '+1 555-0124',
        relationship: 'Spouse'
      },
      bloodType: 'O+',
      allergies: ['Penicillin', 'Nuts'],
      chronicConditions: ['Hypertension'],
      roomNumber: '101',
      doctorId: '1'
    },
    {
      id: '2',
      name: 'Mary Smith',
      email: 'mary.smith@email.com',
      phone: '+1 555-0125',
      dateOfBirth: '1992-07-22',
      gender: 'female',
      address: '456 Oak Ave, City, State 12345',
      emergencyContact: {
        name: 'Robert Smith',
        phone: '+1 555-0126',
        relationship: 'Father'
      },
      bloodType: 'A-',
      allergies: [],
      chronicConditions: ['Diabetes Type 1'],
      roomNumber: '203',
      doctorId: '1'
    }
  ]);

  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      patientId: '1',
      doctorId: '1',
      date: '2025-01-16',
      time: '10:00',
      duration: 30,
      type: 'consultation',
      status: 'scheduled',
      symptoms: ['Chest pain', 'Shortness of breath']
    },
    {
      id: '2',
      patientId: '2',
      doctorId: '1',
      date: '2025-01-16',
      time: '14:30',
      duration: 45,
      type: 'checkup',
      status: 'scheduled',
      symptoms: ['Regular diabetes checkup']
    }
  ]);

  const [rooms, setRooms] = useState<Room[]>([
    {
      id: '1',
      number: '101',
      type: 'general',
      capacity: 2,
      occupied: 1,
      status: 'occupied',
      patientIds: ['1'],
      equipment: ['Heart Monitor', 'IV Stand']
    },
    {
      id: '2',
      number: '102',
      type: 'general',
      capacity: 2,
      occupied: 0,
      status: 'available',
      patientIds: [],
      equipment: ['Heart Monitor', 'IV Stand']
    },
    {
      id: '3',
      number: '201',
      type: 'icu',
      capacity: 1,
      occupied: 0,
      status: 'available',
      patientIds: [],
      equipment: ['Ventilator', 'Heart Monitor', 'Defibrillator']
    },
    {
      id: '4',
      number: '203',
      type: 'general',
      capacity: 1,
      occupied: 1,
      status: 'occupied',
      patientIds: ['2'],
      equipment: ['Heart Monitor']
    }
  ]);

  const [prescriptions, setPrescriptions] = useState<Prescription[]>([
    {
      id: '1',
      patientId: '1',
      doctorId: '1',
      medications: [
        {
          name: 'Lisinopril',
          dosage: '10mg',
          frequency: 'Once daily',
          duration: '30 days',
          instructions: 'Take with food'
        }
      ],
      date: '2025-01-15',
      status: 'active'
    }
  ]);

  const [bills, setBills] = useState<Bill[]>([
    {
      id: '1',
      patientId: '1',
      amount: 250.00,
      description: 'Consultation and basic tests',
      date: '2025-01-15',
      status: 'pending',
      items: [
        {
          description: 'Doctor Consultation',
          quantity: 1,
          unitPrice: 150.00,
          total: 150.00
        },
        {
          description: 'Blood Test',
          quantity: 1,
          unitPrice: 100.00,
          total: 100.00
        }
      ]
    }
  ]);

  const [emergencyAlerts, setEmergencyAlerts] = useState<EmergencyAlert[]>([]);

  const addPatient = (patient: Omit<Patient, 'id'>) => {
    const newPatient = {
      ...patient,
      id: Date.now().toString()
    };
    setPatients(prev => [...prev, newPatient]);
  };

  const updatePatient = (id: string, patientUpdate: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...patientUpdate } : p));
  };

  const addAppointment = (appointment: Omit<Appointment, 'id'>) => {
    const newAppointment = {
      ...appointment,
      id: Date.now().toString()
    };
    setAppointments(prev => [...prev, newAppointment]);
  };

  const updateAppointment = (id: string, appointmentUpdate: Partial<Appointment>) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, ...appointmentUpdate } : a));
  };

  const addEmergencyAlert = (alert: Omit<EmergencyAlert, 'id' | 'timestamp'>) => {
    const newAlert = {
      ...alert,
      id: Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    setEmergencyAlerts(prev => [...prev, newAlert]);
  };

  const resolveEmergencyAlert = (id: string) => {
    setEmergencyAlerts(prev => prev.map(alert => 
      alert.id === id ? { ...alert, status: 'resolved' } : alert
    ));
  };

  return (
    <DataContext.Provider value={{
      patients,
      appointments,
      rooms,
      prescriptions,
      bills,
      emergencyAlerts,
      addPatient,
      updatePatient,
      addAppointment,
      updateAppointment,
      addEmergencyAlert,
      resolveEmergencyAlert
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
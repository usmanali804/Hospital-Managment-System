import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Calendar, Plus, Clock } from 'lucide-react-native';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import AppointmentCard from '@/components/AppointmentCard';
import { Appointment } from '@/types';

export default function Appointments() {
  const { appointments, patients, addAppointment, updateAppointment } = useData();
  const { user } = useAuth();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAppointment, setNewAppointment] = useState<Partial<Appointment>>({
    patientId: '',
    doctorId: user?.id || '',
    date: selectedDate,
    time: '',
    duration: 30,
    type: 'consultation',
    status: 'scheduled',
    symptoms: []
  });

  const filteredAppointments = appointments.filter(appointment => {
    if (user?.role === 'patient') {
      return appointment.patientId === user.id;
    }
    if (user?.role === 'doctor') {
      return appointment.doctorId === user.id;
    }
    return true; // Admin and nurse see all
  });

  const todayAppointments = filteredAppointments.filter(
    appointment => appointment.date === selectedDate
  );

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient?.name || 'Unknown Patient';
  };

  const getDoctorName = (doctorId: string) => {
    if (doctorId === '1') return 'Sarah Johnson';
    return 'Unknown Doctor';
  };

  const handleAddAppointment = () => {
    if (newAppointment.patientId && newAppointment.date && newAppointment.time) {
      addAppointment(newAppointment as Omit<Appointment, 'id'>);
      setShowAddModal(false);
      setNewAppointment({
        patientId: '',
        doctorId: user?.id || '',
        date: selectedDate,
        time: '',
        duration: 30,
        type: 'consultation',
        status: 'scheduled',
        symptoms: []
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Appointments</Text>
        {(user?.role === 'admin' || user?.role === 'doctor') && (
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setShowAddModal(true)}
          >
            <Plus size={20} color="white" />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.dateSelector}>
        <Calendar size={20} color="#2563EB" />
        <TextInput
          style={styles.dateInput}
          value={selectedDate}
          onChangeText={setSelectedDate}
          placeholder="YYYY-MM-DD"
        />
        <Text style={styles.appointmentCount}>
          {todayAppointments.length} appointments
        </Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {todayAppointments.length === 0 ? (
          <View style={styles.emptyState}>
            <Clock size={48} color="#94A3B8" />
            <Text style={styles.emptyText}>No appointments for this date</Text>
          </View>
        ) : (
          todayAppointments
            .sort((a, b) => a.time.localeCompare(b.time))
            .map(appointment => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                patientName={getPatientName(appointment.patientId)}
                doctorName={getDoctorName(appointment.doctorId)}
                onPress={() => {
                  // Navigate to appointment details
                }}
              />
            ))
        )}
      </ScrollView>

      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="formSheet"
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowAddModal(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>New Appointment</Text>
            <TouchableOpacity onPress={handleAddAppointment}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Patient *</Text>
              <View style={styles.pickerContainer}>
                {patients.map(patient => (
                  <TouchableOpacity
                    key={patient.id}
                    style={[
                      styles.pickerOption,
                      newAppointment.patientId === patient.id && styles.pickerOptionSelected
                    ]}
                    onPress={() => setNewAppointment({...newAppointment, patientId: patient.id})}
                  >
                    <Text style={[
                      styles.pickerOptionText,
                      newAppointment.patientId === patient.id && styles.pickerOptionTextSelected
                    ]}>
                      {patient.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Date *</Text>
              <TextInput
                style={styles.input}
                value={newAppointment.date}
                onChangeText={(text) => setNewAppointment({...newAppointment, date: text})}
                placeholder="YYYY-MM-DD"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Time *</Text>
              <TextInput
                style={styles.input}
                value={newAppointment.time}
                onChangeText={(text) => setNewAppointment({...newAppointment, time: text})}
                placeholder="HH:MM (24-hour format)"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Duration (minutes)</Text>
              <TextInput
                style={styles.input}
                value={newAppointment.duration?.toString()}
                onChangeText={(text) => setNewAppointment({...newAppointment, duration: parseInt(text) || 30})}
                placeholder="30"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Type</Text>
              <View style={styles.typeButtons}>
                {['consultation', 'checkup', 'surgery', 'therapy'].map(type => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typeButton,
                      newAppointment.type === type && styles.typeButtonSelected
                    ]}
                    onPress={() => setNewAppointment({...newAppointment, type: type as any})}
                  >
                    <Text style={[
                      styles.typeButtonText,
                      newAppointment.type === type && styles.typeButtonTextSelected
                    ]}>
                      {type}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Symptoms/Notes</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={newAppointment.symptoms?.join(', ')}
                onChangeText={(text) => setNewAppointment({
                  ...newAppointment, 
                  symptoms: text.split(',').map(s => s.trim()).filter(Boolean)
                })}
                placeholder="Enter symptoms or notes (comma-separated)"
                multiline
                numberOfLines={3}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  addButton: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  dateInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: '#1E293B',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  appointmentCount: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 12,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 16,
    color: '#64748B',
    marginTop: 16,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  cancelText: {
    fontSize: 16,
    color: '#64748B',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
  },
  saveText: {
    fontSize: 16,
    color: '#2563EB',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#1F2937',
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  pickerOption: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  pickerOptionSelected: {
    backgroundColor: '#EFF6FF',
  },
  pickerOptionText: {
    fontSize: 16,
    color: '#1F2937',
  },
  pickerOptionTextSelected: {
    color: '#2563EB',
    fontWeight: '500',
  },
  typeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  typeButtonSelected: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  typeButtonText: {
    fontSize: 14,
    color: '#374151',
    textTransform: 'capitalize',
  },
  typeButtonTextSelected: {
    color: 'white',
  },
});
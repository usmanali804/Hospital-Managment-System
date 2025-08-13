import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Pill, User, Calendar, CircleCheck as CheckCircle, Clock, Circle as XCircle } from 'lucide-react-native';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Prescription } from '@/types';

export default function Prescriptions() {
  const { prescriptions, patients } = useData();
  const { user } = useAuth();

  const filteredPrescriptions = prescriptions.filter(prescription => {
    if (user?.role === 'patient') {
      return prescription.patientId === user.id;
    }
    if (user?.role === 'doctor') {
      return prescription.doctorId === user.id;
    }
    return true; // Admin sees all
  });

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient?.name || 'Unknown Patient';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return '#059669';
      case 'completed': return '#64748B';
      case 'cancelled': return '#DC2626';
      default: return '#64748B';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return Clock;
      case 'completed': return CheckCircle;
      case 'cancelled': return XCircle;
      default: return Clock;
    }
  };

  const PrescriptionCard = ({ prescription }: { prescription: Prescription }) => {
    const StatusIcon = getStatusIcon(prescription.status);
    
    return (
      <View style={styles.prescriptionCard}>
        <View style={styles.prescriptionHeader}>
          <View style={styles.patientInfo}>
            <View style={[styles.statusIcon, { backgroundColor: `${getStatusColor(prescription.status)}20` }]}>
              <StatusIcon size={20} color={getStatusColor(prescription.status)} />
            </View>
            <View style={styles.prescriptionDetails}>
              <Text style={styles.patientName}>{getPatientName(prescription.patientId)}</Text>
              <Text style={styles.prescriptionDate}>{prescription.date}</Text>
            </View>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(prescription.status) }]}>
            <Text style={styles.statusText}>{prescription.status}</Text>
          </View>
        </View>

        <View style={styles.medicationsContainer}>
          {prescription.medications.map((medication, index) => (
            <View key={index} style={styles.medicationItem}>
              <View style={styles.medicationHeader}>
                <Pill size={16} color="#2563EB" />
                <Text style={styles.medicationName}>{medication.name}</Text>
                <Text style={styles.medicationDosage}>{medication.dosage}</Text>
              </View>
              <Text style={styles.medicationDetails}>
                {medication.frequency} • {medication.duration}
              </Text>
              {medication.instructions && (
                <Text style={styles.medicationInstructions}>
                  {medication.instructions}
                </Text>
              )}
            </View>
          ))}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Prescriptions</Text>
        <View style={styles.statsContainer}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{filteredPrescriptions.filter(p => p.status === 'active').length}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{filteredPrescriptions.filter(p => p.status === 'completed').length}</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredPrescriptions.length === 0 ? (
          <View style={styles.emptyState}>
            <Pill size={48} color="#94A3B8" />
            <Text style={styles.emptyText}>No prescriptions found</Text>
          </View>
        ) : (
          filteredPrescriptions.map(prescription => (
            <PrescriptionCard key={prescription.id} prescription={prescription} />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  stat: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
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
  prescriptionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  prescriptionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  patientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  prescriptionDetails: {
    marginLeft: 12,
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  prescriptionDate: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: 'white',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  medicationsContainer: {
    gap: 12,
  },
  medicationItem: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#2563EB',
  },
  medicationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  medicationName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginLeft: 8,
    flex: 1,
  },
  medicationDosage: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '500',
  },
  medicationDetails: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  medicationInstructions: {
    fontSize: 12,
    color: '#475569',
    fontStyle: 'italic',
  },
});
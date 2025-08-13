import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { User, Phone, Calendar, MapPin } from 'lucide-react-native';
import { Patient } from '@/types';

interface PatientCardProps {
  patient: Patient;
  onPress?: () => void;
}

export default function PatientCard({ patient, onPress }: PatientCardProps) {
  const getStatusColor = () => {
    if (patient.roomNumber) return '#059669'; // Green for admitted
    return '#64748B'; // Gray for outpatient
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <View style={styles.patientInfo}>
          <View style={styles.avatarContainer}>
            <User size={20} color="white" />
          </View>
          <View style={styles.nameContainer}>
            <Text style={styles.name}>{patient.name}</Text>
            <Text style={styles.id}>ID: {patient.id}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
          <Text style={styles.statusText}>
            {patient.roomNumber ? 'Admitted' : 'Outpatient'}
          </Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Phone size={16} color="#64748B" />
          <Text style={styles.detailText}>{patient.phone}</Text>
        </View>
        <View style={styles.detailRow}>
          <Calendar size={16} color="#64748B" />
          <Text style={styles.detailText}>Age: {new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear()}</Text>
        </View>
        {patient.roomNumber && (
          <View style={styles.detailRow}>
            <MapPin size={16} color="#64748B" />
            <Text style={styles.detailText}>Room {patient.roomNumber}</Text>
          </View>
        )}
      </View>

      {patient.allergies.length > 0 && (
        <View style={styles.allergies}>
          <Text style={styles.allergiesLabel}>Allergies:</Text>
          <Text style={styles.allergiesText}>{patient.allergies.join(', ')}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  patientInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameContainer: {
    marginLeft: 12,
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  id: {
    fontSize: 12,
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
  },
  details: {
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  detailText: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 8,
  },
  allergies: {
    backgroundColor: '#FEF2F2',
    padding: 8,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#DC2626',
  },
  allergiesLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
  allergiesText: {
    fontSize: 12,
    color: '#7F1D1D',
    marginTop: 2,
  },
});
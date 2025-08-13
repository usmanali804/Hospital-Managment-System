import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Clock, User, MapPin, Activity } from 'lucide-react-native';
import { Appointment } from '@/types';

interface AppointmentCardProps {
  appointment: Appointment;
  patientName?: string;
  doctorName?: string;
  onPress?: () => void;
}

export default function AppointmentCard({ 
  appointment, 
  patientName = 'Unknown Patient',
  doctorName = 'Unknown Doctor',
  onPress 
}: AppointmentCardProps) {
  const getStatusColor = () => {
    switch (appointment.status) {
      case 'scheduled': return '#2563EB';
      case 'in-progress': return '#059669';
      case 'completed': return '#64748B';
      case 'cancelled': return '#DC2626';
      default: return '#64748B';
    }
  };

  const getTypeIcon = () => {
    switch (appointment.type) {
      case 'surgery': return Activity;
      case 'consultation': return User;
      case 'checkup': return Activity;
      case 'therapy': return Activity;
      default: return User;
    }
  };

  const TypeIcon = getTypeIcon();

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <View style={[styles.typeIcon, { backgroundColor: `${getStatusColor()}20` }]}>
          <TypeIcon size={20} color={getStatusColor()} />
        </View>
        <View style={styles.appointmentInfo}>
          <Text style={styles.patientName}>{patientName}</Text>
          <Text style={styles.doctorName}>Dr. {doctorName}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
          <Text style={styles.statusText}>{appointment.status}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <Clock size={16} color="#64748B" />
          <Text style={styles.detailText}>
            {appointment.date} at {appointment.time}
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Activity size={16} color="#64748B" />
          <Text style={styles.detailText}>
            {appointment.type} ({appointment.duration} min)
          </Text>
        </View>
      </View>

      {appointment.symptoms && appointment.symptoms.length > 0 && (
        <View style={styles.symptoms}>
          <Text style={styles.symptomsLabel}>Symptoms:</Text>
          <Text style={styles.symptomsText}>
            {appointment.symptoms.join(', ')}
          </Text>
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
    alignItems: 'center',
    marginBottom: 12,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  appointmentInfo: {
    flex: 1,
    marginLeft: 12,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  doctorName: {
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
  symptoms: {
    backgroundColor: '#FEF3C7',
    padding: 8,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#D97706',
  },
  symptomsLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400E',
  },
  symptomsText: {
    fontSize: 12,
    color: '#78350F',
    marginTop: 2,
  },
});
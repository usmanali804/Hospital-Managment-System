import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TriangleAlert as AlertTriangle, CircleCheck as CheckCircle, Clock, MapPin } from 'lucide-react-native';
import { EmergencyAlert as Alert } from '@/types';

interface EmergencyAlertProps {
  alert: Alert;
  onResolve?: () => void;
}

export default function EmergencyAlert({ alert, onResolve }: EmergencyAlertProps) {
  const getPriorityColor = () => {
    switch (alert.priority) {
      case 'critical': return '#DC2626';
      case 'high': return '#EA580C';
      case 'medium': return '#D97706';
      case 'low': return '#059669';
      default: return '#64748B';
    }
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <View style={[styles.container, { borderLeftColor: getPriorityColor() }]}>
      <View style={styles.header}>
        <View style={styles.alertInfo}>
          <View style={[styles.priorityIcon, { backgroundColor: `${getPriorityColor()}20` }]}>
            {alert.status === 'resolved' ? (
              <CheckCircle size={20} color="#059669" />
            ) : (
              <AlertTriangle size={20} color={getPriorityColor()} />
            )}
          </View>
          <View style={styles.titleContainer}>
            <Text style={styles.alertType}>{alert.type.replace('-', ' ').toUpperCase()}</Text>
            <Text style={styles.priority}>{alert.priority.toUpperCase()}</Text>
          </View>
        </View>
        <View style={[styles.statusBadge, { 
          backgroundColor: alert.status === 'resolved' ? '#059669' : getPriorityColor() 
        }]}>
          <Text style={styles.statusText}>{alert.status}</Text>
        </View>
      </View>

      <Text style={styles.description}>{alert.description}</Text>

      <View style={styles.details}>
        <View style={styles.detailRow}>
          <MapPin size={16} color="#64748B" />
          <Text style={styles.detailText}>{alert.location}</Text>
        </View>
        <View style={styles.detailRow}>
          <Clock size={16} color="#64748B" />
          <Text style={styles.detailText}>{formatTime(alert.timestamp)}</Text>
        </View>
      </View>

      {alert.status === 'active' && onResolve && (
        <TouchableOpacity style={styles.resolveButton} onPress={onResolve}>
          <CheckCircle size={16} color="white" />
          <Text style={styles.resolveButtonText}>Mark as Resolved</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    borderLeftWidth: 4,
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
  alertInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  priorityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleContainer: {
    marginLeft: 12,
    flex: 1,
  },
  alertType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  priority: {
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
    textTransform: 'capitalize',
  },
  description: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 12,
    lineHeight: 20,
  },
  details: {
    marginBottom: 12,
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
  resolveButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  resolveButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
});
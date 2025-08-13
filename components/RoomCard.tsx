import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Bed, Users, Wrench, CircleAlert as AlertCircle } from 'lucide-react-native';
import { Room } from '@/types';

interface RoomCardProps {
  room: Room;
  onPress?: () => void;
}

export default function RoomCard({ room, onPress }: RoomCardProps) {
  const getStatusColor = () => {
    switch (room.status) {
      case 'available': return '#059669';
      case 'occupied': return '#D97706';
      case 'maintenance': return '#DC2626';
      case 'reserved': return '#2563EB';
      default: return '#64748B';
    }
  };

  const getStatusIcon = () => {
    switch (room.status) {
      case 'available': return Bed;
      case 'occupied': return Users;
      case 'maintenance': return Wrench;
      case 'reserved': return AlertCircle;
      default: return Bed;
    }
  };

  const StatusIcon = getStatusIcon();

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <View style={[styles.statusIcon, { backgroundColor: `${getStatusColor()}20` }]}>
          <StatusIcon size={20} color={getStatusColor()} />
        </View>
        <View style={styles.roomInfo}>
          <Text style={styles.roomNumber}>Room {room.number}</Text>
          <Text style={styles.roomType}>{room.type.toUpperCase()}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor() }]}>
          <Text style={styles.statusText}>{room.status}</Text>
        </View>
      </View>

      <View style={styles.occupancy}>
        <Text style={styles.occupancyText}>
          Occupancy: {room.occupied}/{room.capacity}
        </Text>
        <View style={styles.occupancyBar}>
          <View 
            style={[
              styles.occupancyFill, 
              { 
                width: `${(room.occupied / room.capacity) * 100}%`,
                backgroundColor: getStatusColor()
              }
            ]} 
          />
        </View>
      </View>

      {room.equipment.length > 0 && (
        <View style={styles.equipment}>
          <Text style={styles.equipmentLabel}>Equipment:</Text>
          <Text style={styles.equipmentText}>
            {room.equipment.join(', ')}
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
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  roomInfo: {
    flex: 1,
    marginLeft: 12,
  },
  roomNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  roomType: {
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
  occupancy: {
    marginBottom: 12,
  },
  occupancyText: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 4,
  },
  occupancyBar: {
    height: 6,
    backgroundColor: '#E2E8F0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  occupancyFill: {
    height: '100%',
    borderRadius: 3,
  },
  equipment: {
    backgroundColor: '#F1F5F9',
    padding: 8,
    borderRadius: 8,
  },
  equipmentLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  equipmentText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
});
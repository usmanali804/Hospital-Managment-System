import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Filter, ChartBar as BarChart3 } from 'lucide-react-native';
import { useData } from '@/contexts/DataContext';
import RoomCard from '@/components/RoomCard';

export default function Rooms() {
  const { rooms } = useData();
  const [filterType, setFilterType] = useState<'all' | 'available' | 'occupied' | 'maintenance'>('all');

  const filteredRooms = rooms.filter(room => {
    if (filterType === 'all') return true;
    return room.status === filterType;
  });

  const roomStats = {
    total: rooms.length,
    available: rooms.filter(r => r.status === 'available').length,
    occupied: rooms.filter(r => r.status === 'occupied').length,
    maintenance: rooms.filter(r => r.status === 'maintenance').length,
    occupancyRate: Math.round((rooms.filter(r => r.status === 'occupied').length / rooms.length) * 100)
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Room Management</Text>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => {
            const filters = ['all', 'available', 'occupied', 'maintenance'] as const;
            const currentIndex = filters.indexOf(filterType);
            const nextIndex = (currentIndex + 1) % filters.length;
            setFilterType(filters[nextIndex]);
          }}
        >
          <Filter size={20} color="#2563EB" />
        </TouchableOpacity>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <BarChart3 size={24} color="#2563EB" />
          <Text style={styles.statValue}>{roomStats.occupancyRate}%</Text>
          <Text style={styles.statLabel}>Occupancy Rate</Text>
        </View>
        
        <View style={styles.statsGrid}>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatValue}>{roomStats.available}</Text>
            <Text style={styles.miniStatLabel}>Available</Text>
          </View>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatValue}>{roomStats.occupied}</Text>
            <Text style={styles.miniStatLabel}>Occupied</Text>
          </View>
          <View style={styles.miniStat}>
            <Text style={styles.miniStatValue}>{roomStats.maintenance}</Text>
            <Text style={styles.miniStatLabel}>Maintenance</Text>
          </View>
        </View>
      </View>

      <View style={styles.filterTabs}>
        <Text style={styles.filterText}>
          {filterType === 'all' ? 'All Rooms' : 
           filterType.charAt(0).toUpperCase() + filterType.slice(1) + ' Rooms'}
        </Text>
        <Text style={styles.countText}>({filteredRooms.length})</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredRooms.map(room => (
          <RoomCard
            key={room.id}
            room={room}
            onPress={() => {
              // Navigate to room details
            }}
          />
        ))}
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
  filterButton: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 16,
  },
  statCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  statsGrid: {
    flex: 1,
    justifyContent: 'space-between',
  },
  miniStat: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 8,
    marginVertical: 2,
  },
  miniStatValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  miniStatLabel: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
  },
  filterTabs: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  filterText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  countText: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 8,
  },
  content: {
    flex: 1,
    padding: 16,
  },
});
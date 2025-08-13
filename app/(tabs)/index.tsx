import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Users, Calendar, Bed, TriangleAlert as AlertTriangle, Heart, TrendingUp, Clock, Activity } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import StatCard from '@/components/StatCard';

export default function Dashboard() {
  const { user } = useAuth();
  const { patients, appointments, rooms, emergencyAlerts } = useData();

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 17) greeting = 'Good afternoon';
    if (hour >= 17) greeting = 'Good evening';
    
    return `${greeting}, ${user?.name}`;
  };

  const getStats = () => {
    const activeAppointments = appointments.filter(a => a.status === 'scheduled').length;
    const occupiedRooms = rooms.filter(r => r.status === 'occupied').length;
    const totalRooms = rooms.length;
    const activeAlerts = emergencyAlerts.filter(a => a.status === 'active').length;
    const admittedPatients = patients.filter(p => p.roomNumber).length;

    return [
      {
        title: 'Total Patients',
        value: patients.length,
        icon: Users,
        color: '#2563EB',
        trend: { value: 12, isPositive: true }
      },
      {
        title: 'Active Appointments',
        value: activeAppointments,
        icon: Calendar,
        color: '#059669',
        trend: { value: 8, isPositive: true }
      },
      {
        title: 'Room Occupancy',
        value: `${occupiedRooms}/${totalRooms}`,
        icon: Bed,
        color: '#D97706',
        trend: { value: 5, isPositive: false }
      },
      {
        title: 'Emergency Alerts',
        value: activeAlerts,
        icon: AlertTriangle,
        color: activeAlerts > 0 ? '#DC2626' : '#059669',
      },
    ];
  };

  const stats = getStats();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>{getWelcomeMessage()}</Text>
          <Text style={styles.roleText}>{user?.role?.toUpperCase()}</Text>
        </View>

        <View style={styles.statsGrid}>
          {stats.map((stat, index) => (
            <View key={index} style={styles.statCardContainer}>
              <StatCard {...stat} />
            </View>
          ))}
        </View>

        <View style={styles.quickActions}>
          <Text style={styles.sectionTitle}>Quick Overview</Text>
          
          <View style={styles.overviewCards}>
            <View style={styles.overviewCard}>
              <Heart size={24} color="#DC2626" />
              <Text style={styles.overviewTitle}>Critical Patients</Text>
              <Text style={styles.overviewValue}>
                {patients.filter(p => p.chronicConditions.length > 0).length}
              </Text>
            </View>

            <View style={styles.overviewCard}>
              <Clock size={24} color="#D97706" />
              <Text style={styles.overviewTitle}>Pending Tasks</Text>
              <Text style={styles.overviewValue}>
                {appointments.filter(a => a.status === 'scheduled').length}
              </Text>
            </View>

            <View style={styles.overviewCard}>
              <Activity size={24} color="#059669" />
              <Text style={styles.overviewTitle}>Today's Activity</Text>
              <Text style={styles.overviewValue}>
                {appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.recentActivity}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityList}>
            <View style={styles.activityItem}>
              <View style={[styles.activityDot, { backgroundColor: '#059669' }]} />
              <Text style={styles.activityText}>New patient registered - John Doe</Text>
              <Text style={styles.activityTime}>2h ago</Text>
            </View>
            <View style={styles.activityItem}>
              <View style={[styles.activityDot, { backgroundColor: '#2563EB' }]} />
              <Text style={styles.activityText}>Appointment scheduled with Dr. Johnson</Text>
              <Text style={styles.activityTime}>4h ago</Text>
            </View>
            <View style={styles.activityItem}>
              <View style={[styles.activityDot, { backgroundColor: '#D97706' }]} />
              <Text style={styles.activityText}>Room 203 maintenance completed</Text>
              <Text style={styles.activityTime}>6h ago</Text>
            </View>
          </View>
        </View>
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
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  roleText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    gap: 12,
  },
  statCardContainer: {
    width: '48%',
  },
  quickActions: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 16,
  },
  overviewCards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  overviewCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  overviewTitle: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 8,
    textAlign: 'center',
  },
  overviewValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 4,
  },
  recentActivity: {
    padding: 20,
    paddingTop: 0,
  },
  activityList: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 12,
  },
  activityText: {
    flex: 1,
    fontSize: 14,
    color: '#475569',
  },
  activityTime: {
    fontSize: 12,
    color: '#94A3B8',
  },
});
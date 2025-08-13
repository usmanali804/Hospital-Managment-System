import { Tabs } from 'expo-router';
import { Chrome as Home, Users, Calendar, Bed, Pill, CreditCard, TriangleAlert as AlertTriangle, Settings } from 'lucide-react-native';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function TabLayout() {
  const { user, setUserRole } = useAuth();

  const getTabsForRole = () => {
    const baseTabs = [
      { name: 'index', title: 'Dashboard', icon: Home },
    ];

    switch (user?.role) {
      case 'doctor':
        return [
          ...baseTabs,
          { name: 'patients', title: 'Patients', icon: Users },
          { name: 'appointments', title: 'Appointments', icon: Calendar },
          { name: 'prescriptions', title: 'Prescriptions', icon: Pill },
          { name: 'emergency', title: 'Emergency', icon: AlertTriangle },
          { name: 'settings', title: 'Settings', icon: Settings },
        ];
      case 'nurse':
        return [
          ...baseTabs,
          { name: 'patients', title: 'Patients', icon: Users },
          { name: 'rooms', title: 'Rooms', icon: Bed },
          { name: 'emergency', title: 'Emergency', icon: AlertTriangle },
          { name: 'settings', title: 'Settings', icon: Settings },
        ];
      case 'admin':
        return [
          ...baseTabs,
          { name: 'patients', title: 'Patients', icon: Users },
          { name: 'appointments', title: 'Appointments', icon: Calendar },
          { name: 'rooms', title: 'Rooms', icon: Bed },
          { name: 'billing', title: 'Billing', icon: CreditCard },
          { name: 'emergency', title: 'Emergency', icon: AlertTriangle },
          { name: 'settings', title: 'Settings', icon: Settings },
        ];
      case 'patient':
        return [
          ...baseTabs,
          { name: 'appointments', title: 'My Appointments', icon: Calendar },
          { name: 'prescriptions', title: 'Prescriptions', icon: Pill },
          { name: 'billing', title: 'Billing', icon: CreditCard },
          { name: 'settings', title: 'Settings', icon: Settings },
        ];
      default:
        return [...baseTabs, { name: 'settings', title: 'Settings', icon: Settings }];
    }
  };

  const tabs = getTabsForRole();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#2563EB',
        },
        headerTintColor: 'white',
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerRight: () => (
          <View style={styles.headerRight}>
            <Text style={styles.roleText}>{user?.role?.toUpperCase()}</Text>
          </View>
        ),
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#64748B',
        tabBarStyle: {
          backgroundColor: 'white',
          borderTopColor: '#E2E8F0',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      {tabs.map(tab => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ size, color }) => (
              <tab.icon size={size} color={color} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerRight: {
    marginRight: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  roleText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});
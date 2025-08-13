import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { User, Shield, Bell, Palette, CircleHelp as HelpCircle, Info } from 'lucide-react-native';
import { useAuth } from '@/contexts/AuthContext';

export default function Settings() {
  const { user, setUserRole } = useAuth();

  const roleOptions = [
    { key: 'doctor', label: 'Doctor', description: 'Access patient records, appointments, prescriptions' },
    { key: 'nurse', label: 'Nurse', description: 'Manage patients, rooms, emergency alerts' },
    { key: 'admin', label: 'Administrator', description: 'Full system access including billing and management' },
    { key: 'patient', label: 'Patient', description: 'View appointments, prescriptions, and billing' },
  ];

  const settingsOptions = [
    { icon: Bell, title: 'Notifications', description: 'Manage alert preferences' },
    { icon: Shield, title: 'Privacy & Security', description: 'Data protection settings' },
    { icon: Palette, title: 'Appearance', description: 'Theme and display options' },
    { icon: HelpCircle, title: 'Help & Support', description: 'Get assistance and documentation' },
    { icon: Info, title: 'About', description: 'App version and information' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Current User</Text>
          <View style={styles.userCard}>
            <View style={styles.userAvatar}>
              <User size={24} color="white" />
            </View>
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user?.name}</Text>
              <Text style={styles.userRole}>{user?.role?.toUpperCase()}</Text>
              {user?.department && (
                <Text style={styles.userDepartment}>{user.department}</Text>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Switch Role</Text>
          <Text style={styles.sectionDescription}>
            Experience the app from different user perspectives
          </Text>
          {roleOptions.map((role) => (
            <TouchableOpacity
              key={role.key}
              style={[
                styles.roleOption,
                user?.role === role.key && styles.roleOptionActive
              ]}
              onPress={() => setUserRole(role.key as any)}
            >
              <View style={styles.roleInfo}>
                <Text style={[
                  styles.roleTitle,
                  user?.role === role.key && styles.roleTextActive
                ]}>
                  {role.label}
                </Text>
                <Text style={[
                  styles.roleDescription,
                  user?.role === role.key && styles.roleDescriptionActive
                ]}>
                  {role.description}
                </Text>
              </View>
              {user?.role === role.key && (
                <View style={styles.activeIndicator}>
                  <Text style={styles.activeText}>ACTIVE</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>App Settings</Text>
          {settingsOptions.map((option, index) => (
            <TouchableOpacity key={index} style={styles.settingOption}>
              <View style={styles.settingIcon}>
                <option.icon size={20} color="#64748B" />
              </View>
              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>{option.title}</Text>
                <Text style={styles.settingDescription}>{option.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Hospital Management System</Text>
          <Text style={styles.versionText}>Version 1.0.0</Text>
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
  section: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 16,
  },
  userCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  userAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  userRole: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '500',
    marginTop: 2,
  },
  userDepartment: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  roleOption: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  roleOptionActive: {
    borderColor: '#2563EB',
    backgroundColor: '#EFF6FF',
  },
  roleInfo: {
    flex: 1,
  },
  roleTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  roleTextActive: {
    color: '#2563EB',
  },
  roleDescription: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  roleDescriptionActive: {
    color: '#1D4ED8',
  },
  activeIndicator: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  activeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '600',
  },
  settingOption: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  settingInfo: {
    marginLeft: 12,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1E293B',
  },
  settingDescription: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  footerText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  versionText: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
});
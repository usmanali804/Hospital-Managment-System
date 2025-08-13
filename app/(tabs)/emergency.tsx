import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TriangleAlert as AlertTriangle, Plus, Filter } from 'lucide-react-native';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import EmergencyAlert from '@/components/EmergencyAlert';
import { EmergencyAlert as AlertType } from '@/types';

export default function Emergency() {
  const { emergencyAlerts, addEmergencyAlert, resolveEmergencyAlert } = useData();
  const { user } = useAuth();
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'resolved'>('active');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newAlert, setNewAlert] = useState<Partial<AlertType>>({
    type: 'code-red',
    location: '',
    description: '',
    priority: 'high',
    status: 'active'
  });

  const filteredAlerts = emergencyAlerts.filter(alert => {
    if (filterStatus === 'all') return true;
    return alert.status === filterStatus;
  });

  const activeAlertsCount = emergencyAlerts.filter(a => a.status === 'active').length;
  const criticalAlertsCount = emergencyAlerts.filter(a => a.priority === 'critical' && a.status === 'active').length;

  const handleAddAlert = () => {
    if (newAlert.type && newAlert.location && newAlert.description) {
      addEmergencyAlert(newAlert as Omit<AlertType, 'id' | 'timestamp'>);
      setShowAddModal(false);
      setNewAlert({
        type: 'code-red',
        location: '',
        description: '',
        priority: 'high',
        status: 'active'
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Emergency Center</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => {
              const statuses = ['active', 'resolved', 'all'] as const;
              const currentIndex = statuses.indexOf(filterStatus);
              const nextIndex = (currentIndex + 1) % statuses.length;
              setFilterStatus(statuses[nextIndex]);
            }}
          >
            <Filter size={20} color="#2563EB" />
          </TouchableOpacity>
          
          {(user?.role === 'admin' || user?.role === 'nurse' || user?.role === 'doctor') && (
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => setShowAddModal(true)}
            >
              <Plus size={20} color="white" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={[styles.alertStat, { backgroundColor: activeAlertsCount > 0 ? '#FEF2F2' : '#F0FDF4' }]}>
          <AlertTriangle size={24} color={activeAlertsCount > 0 ? '#DC2626' : '#059669'} />
          <Text style={[
            styles.alertStatValue, 
            { color: activeAlertsCount > 0 ? '#DC2626' : '#059669' }
          ]}>
            {activeAlertsCount}
          </Text>
          <Text style={styles.alertStatLabel}>Active Alerts</Text>
        </View>
        
        <View style={[styles.alertStat, { backgroundColor: criticalAlertsCount > 0 ? '#FEF2F2' : '#F8FAFC' }]}>
          <AlertTriangle size={24} color={criticalAlertsCount > 0 ? '#DC2626' : '#64748B'} />
          <Text style={[
            styles.alertStatValue, 
            { color: criticalAlertsCount > 0 ? '#DC2626' : '#64748B' }
          ]}>
            {criticalAlertsCount}
          </Text>
          <Text style={styles.alertStatLabel}>Critical</Text>
        </View>
      </View>

      <View style={styles.filterTabs}>
        <Text style={styles.filterText}>
          {filterStatus === 'all' ? 'All Alerts' : 
           filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1) + ' Alerts'}
        </Text>
        <Text style={styles.countText}>({filteredAlerts.length})</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredAlerts.length === 0 ? (
          <View style={styles.emptyState}>
            <AlertTriangle size={48} color="#94A3B8" />
            <Text style={styles.emptyText}>
              {filterStatus === 'active' ? 'No active alerts' : 'No alerts found'}
            </Text>
            <Text style={styles.emptySubtext}>
              {filterStatus === 'active' ? 'System is operating normally' : 'All clear'}
            </Text>
          </View>
        ) : (
          filteredAlerts
            .sort((a, b) => {
              // Sort by priority and timestamp
              const priorities = { critical: 4, high: 3, medium: 2, low: 1 };
              const aPriority = priorities[a.priority] || 0;
              const bPriority = priorities[b.priority] || 0;
              
              if (aPriority !== bPriority) return bPriority - aPriority;
              return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
            })
            .map(alert => (
              <EmergencyAlert
                key={alert.id}
                alert={alert}
                onResolve={() => resolveEmergencyAlert(alert.id)}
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
            <Text style={styles.modalTitle}>New Emergency Alert</Text>
            <TouchableOpacity onPress={handleAddAlert}>
              <Text style={styles.saveText}>Send Alert</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Alert Type *</Text>
              <View style={styles.typeButtons}>
                {['code-red', 'code-blue', 'fire', 'security', 'missing-patient'].map(type => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typeButton,
                      newAlert.type === type && styles.typeButtonSelected
                    ]}
                    onPress={() => setNewAlert({...newAlert, type: type as any})}
                  >
                    <Text style={[
                      styles.typeButtonText,
                      newAlert.type === type && styles.typeButtonTextSelected
                    ]}>
                      {type.replace('-', ' ').toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Priority *</Text>
              <View style={styles.priorityButtons}>
                {['low', 'medium', 'high', 'critical'].map(priority => (
                  <TouchableOpacity
                    key={priority}
                    style={[
                      styles.priorityButton,
                      newAlert.priority === priority && styles.priorityButtonSelected,
                      { borderColor: priority === 'critical' ? '#DC2626' : priority === 'high' ? '#EA580C' : '#D97706' }
                    ]}
                    onPress={() => setNewAlert({...newAlert, priority: priority as any})}
                  >
                    <Text style={[
                      styles.priorityButtonText,
                      newAlert.priority === priority && styles.priorityButtonTextSelected
                    ]}>
                      {priority.toUpperCase()}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Location *</Text>
              <TextInput
                style={styles.input}
                value={newAlert.location}
                onChangeText={(text) => setNewAlert({...newAlert, location: text})}
                placeholder="e.g., Room 203, ICU, Emergency Department"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Description *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={newAlert.description}
                onChangeText={(text) => setNewAlert({...newAlert, description: text})}
                placeholder="Describe the emergency situation..."
                multiline
                numberOfLines={4}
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
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButton: {
    backgroundColor: '#DC2626',
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 16,
  },
  alertStat: {
    flex: 1,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  alertStatValue: {
    fontSize: 28,
    fontWeight: 'bold',
    marginTop: 8,
  },
  alertStatLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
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
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#059669',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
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
    color: '#DC2626',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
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
    height: 100,
    textAlignVertical: 'top',
  },
  typeButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  typeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF',
  },
  typeButtonSelected: {
    backgroundColor: '#DC2626',
    borderColor: '#DC2626',
  },
  typeButtonText: {
    fontSize: 12,
    color: '#374151',
    fontWeight: '500',
  },
  typeButtonTextSelected: {
    color: 'white',
  },
  priorityButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  priorityButtonSelected: {
    backgroundColor: '#FEF2F2',
  },
  priorityButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  priorityButtonTextSelected: {
    color: '#DC2626',
  },
});
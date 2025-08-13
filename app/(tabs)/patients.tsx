import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, Plus, Filter } from 'lucide-react-native';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import PatientCard from '@/components/PatientCard';
import { Patient } from '@/types';

export default function Patients() {
  const { patients, addPatient } = useData();
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'admitted' | 'outpatient'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newPatient, setNewPatient] = useState<Partial<Patient>>({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: 'male',
    address: '',
    emergencyContact: {
      name: '',
      phone: '',
      relationship: ''
    },
    bloodType: '',
    allergies: [],
    chronicConditions: []
  });

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterType === 'admitted') return matchesSearch && patient.roomNumber;
    if (filterType === 'outpatient') return matchesSearch && !patient.roomNumber;
    return matchesSearch;
  });

  const handleAddPatient = () => {
    if (newPatient.name && newPatient.email && newPatient.phone) {
      addPatient(newPatient as Omit<Patient, 'id'>);
      setShowAddModal(false);
      setNewPatient({
        name: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gender: 'male',
        address: '',
        emergencyContact: { name: '', phone: '', relationship: '' },
        bloodType: '',
        allergies: [],
        chronicConditions: []
      });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <Search size={20} color="#64748B" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search patients..."
            value={searchTerm}
            onChangeText={setSearchTerm}
          />
        </View>
        
        <View style={styles.actions}>
          <TouchableOpacity 
            style={styles.filterButton}
            onPress={() => {
              const filters = ['all', 'admitted', 'outpatient'] as const;
              const currentIndex = filters.indexOf(filterType);
              const nextIndex = (currentIndex + 1) % filters.length;
              setFilterType(filters[nextIndex]);
            }}
          >
            <Filter size={20} color="#2563EB" />
          </TouchableOpacity>
          
          {(user?.role === 'admin' || user?.role === 'nurse') && (
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => setShowAddModal(true)}
            >
              <Plus size={20} color="white" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.filterTabs}>
        <Text style={styles.filterText}>
          {filterType === 'all' ? 'All Patients' : 
           filterType === 'admitted' ? 'Admitted Patients' : 'Outpatients'}
        </Text>
        <Text style={styles.countText}>({filteredPatients.length})</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredPatients.map(patient => (
          <PatientCard
            key={patient.id}
            patient={patient}
            onPress={() => {
              // Navigate to patient details
            }}
          />
        ))}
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
            <Text style={styles.modalTitle}>Add New Patient</Text>
            <TouchableOpacity onPress={handleAddPatient}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name *</Text>
              <TextInput
                style={styles.input}
                value={newPatient.name}
                onChangeText={(text) => setNewPatient({...newPatient, name: text})}
                placeholder="Enter full name"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email *</Text>
              <TextInput
                style={styles.input}
                value={newPatient.email}
                onChangeText={(text) => setNewPatient({...newPatient, email: text})}
                placeholder="Enter email"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone *</Text>
              <TextInput
                style={styles.input}
                value={newPatient.phone}
                onChangeText={(text) => setNewPatient({...newPatient, phone: text})}
                placeholder="Enter phone number"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Date of Birth</Text>
              <TextInput
                style={styles.input}
                value={newPatient.dateOfBirth}
                onChangeText={(text) => setNewPatient({...newPatient, dateOfBirth: text})}
                placeholder="YYYY-MM-DD"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Address</Text>
              <TextInput
                style={styles.input}
                value={newPatient.address}
                onChangeText={(text) => setNewPatient({...newPatient, address: text})}
                placeholder="Enter address"
                multiline
                numberOfLines={2}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Blood Type</Text>
              <TextInput
                style={styles.input}
                value={newPatient.bloodType}
                onChangeText={(text) => setNewPatient({...newPatient, bloodType: text})}
                placeholder="e.g., O+, A-, B+"
              />
            </View>

            <Text style={styles.sectionTitle}>Emergency Contact</Text>
            
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Contact Name</Text>
              <TextInput
                style={styles.input}
                value={newPatient.emergencyContact?.name}
                onChangeText={(text) => setNewPatient({
                  ...newPatient, 
                  emergencyContact: {...newPatient.emergencyContact!, name: text}
                })}
                placeholder="Emergency contact name"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Contact Phone</Text>
              <TextInput
                style={styles.input}
                value={newPatient.emergencyContact?.phone}
                onChangeText={(text) => setNewPatient({
                  ...newPatient, 
                  emergencyContact: {...newPatient.emergencyContact!, phone: text}
                })}
                placeholder="Emergency contact phone"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Relationship</Text>
              <TextInput
                style={styles.input}
                value={newPatient.emergencyContact?.relationship}
                onChangeText={(text) => setNewPatient({
                  ...newPatient, 
                  emergencyContact: {...newPatient.emergencyContact!, relationship: text}
                })}
                placeholder="e.g., Spouse, Parent, Sibling"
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
    alignItems: 'center',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: '#1E293B',
  },
  actions: {
    flexDirection: 'row',
    marginLeft: 12,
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
    backgroundColor: '#2563EB',
    borderRadius: 12,
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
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
    color: '#2563EB',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 4,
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 24,
    marginBottom: 16,
  },
});
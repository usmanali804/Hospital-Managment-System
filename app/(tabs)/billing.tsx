import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditCard, DollarSign, Clock, CircleCheck as CheckCircle, CircleAlert as AlertCircle } from 'lucide-react-native';
import { useData } from '@/contexts/DataContext';
import { useAuth } from '@/contexts/AuthContext';
import { Bill } from '@/types';

export default function Billing() {
  const { bills, patients } = useData();
  const { user } = useAuth();
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'paid' | 'overdue'>('all');

  const filteredBills = bills.filter(bill => {
    const statusMatch = filterStatus === 'all' || bill.status === filterStatus;
    
    if (user?.role === 'patient') {
      return bill.patientId === user.id && statusMatch;
    }
    return statusMatch; // Admin sees all
  });

  const getPatientName = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    return patient?.name || 'Unknown Patient';
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid': return '#059669';
      case 'pending': return '#D97706';
      case 'overdue': return '#DC2626';
      default: return '#64748B';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid': return CheckCircle;
      case 'pending': return Clock;
      case 'overdue': return AlertCircle;
      default: return Clock;
    }
  };

  const totalAmount = filteredBills.reduce((sum, bill) => sum + bill.amount, 0);
  const paidAmount = filteredBills.filter(b => b.status === 'paid').reduce((sum, bill) => sum + bill.amount, 0);
  const pendingAmount = filteredBills.filter(b => b.status === 'pending').reduce((sum, bill) => sum + bill.amount, 0);

  const BillCard = ({ bill }: { bill: Bill }) => {
    const StatusIcon = getStatusIcon(bill.status);
    
    return (
      <View style={styles.billCard}>
        <View style={styles.billHeader}>
          <View style={styles.billInfo}>
            <View style={[styles.statusIcon, { backgroundColor: `${getStatusColor(bill.status)}20` }]}>
              <StatusIcon size={20} color={getStatusColor(bill.status)} />
            </View>
            <View style={styles.billDetails}>
              <Text style={styles.patientName}>{getPatientName(bill.patientId)}</Text>
              <Text style={styles.billDate}>{bill.date}</Text>
              <Text style={styles.billDescription}>{bill.description}</Text>
            </View>
          </View>
          <View style={styles.amountContainer}>
            <Text style={styles.billAmount}>${bill.amount.toFixed(2)}</Text>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor(bill.status) }]}>
              <Text style={styles.statusText}>{bill.status}</Text>
            </View>
          </View>
        </View>

        <View style={styles.itemsContainer}>
          <Text style={styles.itemsTitle}>Bill Items:</Text>
          {bill.items.map((item, index) => (
            <View key={index} style={styles.billItem}>
              <Text style={styles.itemDescription}>{item.description}</Text>
              <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
              <Text style={styles.itemTotal}>${item.total.toFixed(2)}</Text>
            </View>
          ))}
        </View>

        {user?.role === 'patient' && bill.status === 'pending' && (
          <TouchableOpacity style={styles.payButton}>
            <CreditCard size={16} color="white" />
            <Text style={styles.payButtonText}>Pay Now</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Billing</Text>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => {
            const statuses = ['all', 'pending', 'paid', 'overdue'] as const;
            const currentIndex = statuses.indexOf(filterStatus);
            const nextIndex = (currentIndex + 1) % statuses.length;
            setFilterStatus(statuses[nextIndex]);
          }}
        >
          <Text style={styles.filterButtonText}>
            {filterStatus === 'all' ? 'All' : filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.summaryContainer}>
        <View style={styles.summaryCard}>
          <DollarSign size={24} color="#2563EB" />
          <Text style={styles.summaryValue}>${totalAmount.toFixed(2)}</Text>
          <Text style={styles.summaryLabel}>Total Amount</Text>
        </View>
        
        <View style={styles.summaryStats}>
          <View style={styles.miniStat}>
            <Text style={[styles.miniStatValue, { color: '#059669' }]}>${paidAmount.toFixed(2)}</Text>
            <Text style={styles.miniStatLabel}>Paid</Text>
          </View>
          <View style={styles.miniStat}>
            <Text style={[styles.miniStatValue, { color: '#D97706' }]}>${pendingAmount.toFixed(2)}</Text>
            <Text style={styles.miniStatLabel}>Pending</Text>
          </View>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredBills.length === 0 ? (
          <View style={styles.emptyState}>
            <CreditCard size={48} color="#94A3B8" />
            <Text style={styles.emptyText}>No bills found</Text>
          </View>
        ) : (
          filteredBills.map(bill => (
            <BillCard key={bill.id} bill={bill} />
          ))
        )}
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
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  filterButtonText: {
    fontSize: 14,
    color: '#2563EB',
    fontWeight: '500',
    textTransform: 'capitalize',
  },
  summaryContainer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 16,
  },
  summaryCard: {
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563EB',
    marginTop: 8,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  summaryStats: {
    flex: 1,
    justifyContent: 'space-between',
  },
  miniStat: {
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    marginVertical: 2,
  },
  miniStatValue: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  miniStatLabel: {
    fontSize: 10,
    color: '#64748B',
    marginTop: 2,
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
    fontSize: 16,
    color: '#64748B',
    marginTop: 16,
  },
  billCard: {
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
  billHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  billInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  statusIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  billDetails: {
    marginLeft: 12,
    flex: 1,
  },
  patientName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
  },
  billDate: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  billDescription: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
  },
  amountContainer: {
    alignItems: 'flex-end',
  },
  billAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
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
  itemsContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  itemsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E293B',
    marginBottom: 8,
  },
  billItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  itemDescription: {
    fontSize: 14,
    color: '#475569',
    flex: 1,
  },
  itemQuantity: {
    fontSize: 12,
    color: '#64748B',
    marginHorizontal: 8,
  },
  itemTotal: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1E293B',
  },
  payButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#059669',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  payButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
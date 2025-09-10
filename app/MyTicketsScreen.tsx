import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { apiService } from '../services/apiService';
import QRCodeDisplay from '../components/QRCodeDisplay';

interface TicketData {
  ticket_id: number;
  ticket_uuid: string;
  event_name: string;
  event_id: number;
  product_name: string;
  product_id: number;
  order_amount: string;
  order_date: string;
  qr_code_data: any;
  qr_generated_at: string;
  is_active: boolean;
}

export default function MyTicketsScreen() {
  const router = useRouter();
  const [tickets, setTickets] = useState<TicketData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState<TicketData | null>(null);

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      setLoading(true);
      const result = await apiService.getOrderQRCodes(0); // 0 means get all tickets
      
      if (result.success && result.tickets) {
        setTickets(result.tickets);
      } else {
        setTickets([]);
      }
    } catch (error) {
      console.error('Failed to load tickets:', error);
      Alert.alert('Error', 'Failed to load tickets');
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTickets();
    setRefreshing(false);
  };

  const handleTicketPress = (ticket: TicketData) => {
    setSelectedTicket(ticket);
  };

  const handleBackToTickets = () => {
    setSelectedTicket(null);
  };

  const handleBackToHome = () => {
    router.push('/');
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading your tickets...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (selectedTicket) {
    // Show QR code for selected ticket
    const qrCodeData = {
      qr_id: selectedTicket.ticket_id.toString(),
      qr_data: JSON.stringify(selectedTicket.qr_code_data),
      qr_image: null,
      order: selectedTicket.ticket_id,
      ticket: selectedTicket.ticket_id,
      generated_at: selectedTicket.qr_generated_at,
    };

    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBackToTickets} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back to Tickets</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Ticket QR Code</Text>
        </View>
        
        <View style={styles.content}>
          <View style={styles.ticketInfo}>
            <Text style={styles.eventName}>{selectedTicket.event_name}</Text>
            <Text style={styles.productName}>{selectedTicket.product_name}</Text>
            <Text style={styles.orderInfo}>
              Order Date: {new Date(selectedTicket.order_date).toLocaleDateString()}
            </Text>
          </View>
          
          <QRCodeDisplay
            qrCodes={[qrCodeData]}
            orderId={selectedTicket.ticket_id}
            onRefresh={() => {}}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Tickets</Text>
        <TouchableOpacity onPress={handleBackToHome} style={styles.homeButton}>
          <Text style={styles.homeButtonText}>🏠</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {tickets.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Tickets Found</Text>
            <Text style={styles.emptySubtitle}>
              You haven't purchased any tickets yet.
            </Text>
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => router.push('/explore')}
            >
              <Text style={styles.exploreButtonText}>Explore Events</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.ticketsContainer}>
            {tickets.map((ticket) => (
              <TouchableOpacity
                key={ticket.ticket_id}
                style={styles.ticketCard}
                onPress={() => handleTicketPress(ticket)}
              >
                <View style={styles.ticketHeader}>
                  <Text style={styles.ticketEventName}>{ticket.event_name}</Text>
                  <Text style={styles.ticketStatus}>
                    {ticket.is_active ? '✅ Active' : '❌ Inactive'}
                  </Text>
                </View>
                
                <View style={styles.ticketDetails}>
                  <Text style={styles.ticketProductName}>{ticket.product_name}</Text>
                  <Text style={styles.ticketAmount}>₹{ticket.order_amount}</Text>
                  <Text style={styles.ticketDate}>
                    {new Date(ticket.order_date).toLocaleDateString()}
                  </Text>
                </View>
                
                <View style={styles.ticketActions}>
                  <Text style={styles.viewQRText}>Tap to view QR code →</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  homeButton: {
    padding: 8,
  },
  homeButtonText: {
    fontSize: 24,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  exploreButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  exploreButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  ticketsContainer: {
    padding: 16,
  },
  ticketCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  ticketHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  ticketEventName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  ticketStatus: {
    fontSize: 14,
    color: '#666',
  },
  ticketDetails: {
    marginBottom: 16,
  },
  ticketProductName: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  ticketAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 4,
  },
  ticketDate: {
    fontSize: 14,
    color: '#666',
  },
  ticketActions: {
    alignItems: 'flex-end',
  },
  viewQRText: {
    fontSize: 14,
    color: '#007AFF',
    fontStyle: 'italic',
  },
  ticketInfo: {
    backgroundColor: 'white',
    padding: 20,
    margin: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  eventName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  productName: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  orderInfo: {
    fontSize: 14,
    color: '#666',
  },
});

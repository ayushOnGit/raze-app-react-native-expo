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
import { LinearGradient } from 'expo-linear-gradient';
import { apiService } from '../services/apiService';
import QRCodeDisplay from '../components/QRCodeDisplay';

interface OrderData {
  order_id: number;
  status: string;
  net_price: string;
  type: string;
  created_at: string;
  product?: {
    name: string;
    event?: {
      name: string;
      image?: string;
    };
  };
  qr_codes?: Array<{
    qr_id: string;
    qr_data: string;
    qr_image: string | null;
    generated_at: string;
  }>;
}

export default function OrderHistoryScreen() {
  const router = useRouter();
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const result = await apiService.getUserOrders();
      
      if (result.success && result.orders) {
        setOrders(result.orders);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('Failed to load orders:', error);
      Alert.alert('Error', 'Failed to load order history');
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  const handleOrderPress = async (order: OrderData) => {
    try {
      // Load QR codes for this order
      const qrResult = await apiService.getOrderQRCodes(order.order_id);
      
      if (qrResult.success && qrResult.qr_codes) {
        // Navigate to barcode screen with QR codes
        router.push({
          pathname: '/TicketQRCodeScreen',
          params: { 
            orderId: order.order_id.toString(),
            qrCodes: JSON.stringify(qrResult.qr_codes)
          }
        });
      } else {
        // Generate QR codes if they don't exist
        const generateResult = await apiService.generateOrderQRCodes(order.order_id);
        if (generateResult.success) {
          // Navigate to barcode screen with generated QR codes
          router.push({
            pathname: '/TicketQRCodeScreen',
            params: { 
              orderId: order.order_id.toString(),
              qrCodes: JSON.stringify(generateResult.qr_codes)
            }
          });
        } else {
          Alert.alert('Error', 'Could not load QR codes for this order');
        }
      }
    } catch (error) {
      console.error('Error loading QR codes:', error);
      Alert.alert('Error', 'Failed to load QR codes');
    }
  };

  const handleBackToOrders = () => {
    setSelectedOrder(null);
  };


  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'successful':
        return '#4CAF50';
      case 'pending':
        return '#FF9800';
      case 'failed':
        return '#F44336';
      default:
        return '#757575';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'successful':
        return '✅';
      case 'pending':
        return '⏳';
      case 'failed':
        return '❌';
      default:
        return '📋';
    }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch (error) {
      return 'Invalid Date';
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#00F0B2" />
          <Text style={styles.loadingText}>Loading your orders...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (selectedOrder) {
    // Show QR codes for selected order
    return (
      <SafeAreaView style={styles.container}>
        <LinearGradient
          colors={['#1a1a1a', '#2d2d2d']}
          style={styles.header}
        >
          <TouchableOpacity onPress={handleBackToOrders} style={styles.backButton}>
            <Text style={styles.backButtonText}>← Back to Orders</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Order #{selectedOrder.order_id}</Text>
        </LinearGradient>
        
        <View style={styles.content}>
          <View style={styles.orderInfo}>
            <Text style={styles.eventName}>
              {selectedOrder.product?.event?.name || selectedOrder.product?.name || 'Order'}
            </Text>
            <Text style={styles.orderDetails}>
              Order Date: {formatDate(selectedOrder.created_at)}
            </Text>
            <Text style={styles.orderDetails}>
              Amount: ₹{selectedOrder.net_price}
            </Text>
            <View style={styles.statusContainer}>
              <Text style={styles.statusLabel}>Status:</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(selectedOrder.status) }]}>
                <Text style={styles.statusText}>
                  {getStatusIcon(selectedOrder.status)} {selectedOrder.status.toUpperCase()}
                </Text>
              </View>
            </View>
          </View>
          
          {selectedOrder.qr_codes && selectedOrder.qr_codes.length > 0 ? (
            <QRCodeDisplay
              qrCodes={selectedOrder.qr_codes}
              orderId={selectedOrder.order_id}
              onRefresh={() => {}}
            />
          ) : (
            <View style={styles.noQRCodesContainer}>
              <Text style={styles.noQRCodesText}>No QR codes available for this order</Text>
              <TouchableOpacity 
                style={styles.generateQRButton}
                onPress={() => handleOrderPress(selectedOrder)}
              >
                <Text style={styles.generateQRButtonText}>Generate QR Codes</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.content}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {orders.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Orders Found</Text>
            <Text style={styles.emptySubtitle}>
              You haven't made any orders yet.
            </Text>
            <TouchableOpacity 
              style={styles.exploreButton}
              onPress={() => router.push('/explore')}
            >
              <Text style={styles.exploreButtonText}>Explore Events</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.ordersContainer}>
            {orders.map((order) => (
              <TouchableOpacity
                key={order.order_id}
                style={styles.orderCard}
                onPress={() => handleOrderPress(order)}
              >
                <LinearGradient
                  colors={['#2d2d2d', '#1e1e1e']}
                  style={styles.orderCardGradient}
                >
                  <View style={styles.orderHeader}>
                    <Text style={styles.orderId}>Order #{order.order_id}</Text>
                    <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) }]}>
                      <Text style={styles.statusText}>
                        {getStatusIcon(order.status)} {order.status.toUpperCase()}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.orderDetails}>
                    <Text style={styles.eventName}>
                      {order.product?.event?.name || order.product?.name || 'Order'}
                    </Text>
                    <Text style={styles.orderType}>
                      {order.type.charAt(0).toUpperCase() + order.type.slice(1)}
                    </Text>
                    <Text style={styles.orderDate}>
                      {formatDate(order.created_at)}
                    </Text>
                  </View>
                  
                  <View style={styles.orderFooter}>
                    <Text style={styles.orderAmount}>₹{order.net_price}</Text>
                    <Text style={styles.viewQRText}>Tap to view QR codes →</Text>
                  </View>
                </LinearGradient>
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
    backgroundColor: '#1a1a1a',
  },
  header: {
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: 'white',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#00F0B2',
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
    color: '#ccc',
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
    color: 'white',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  exploreButton: {
    backgroundColor: '#00F0B2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  exploreButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  ordersContainer: {
    padding: 16,
  },
  orderCard: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  orderCardGradient: {
    padding: 20,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  orderDetails: {
    marginBottom: 16,
  },
  eventName: {
    fontSize: 16,
    color: 'white',
    marginBottom: 4,
    fontWeight: '500',
  },
  orderType: {
    fontSize: 14,
    color: '#00F0B2',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 14,
    color: '#ccc',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  orderAmount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  viewQRText: {
    fontSize: 14,
    color: '#00F0B2',
    fontStyle: 'italic',
  },
  orderInfo: {
    backgroundColor: '#2d2d2d',
    padding: 20,
    margin: 16,
    borderRadius: 12,
  },
  orderDetails: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  statusLabel: {
    fontSize: 14,
    color: '#ccc',
    marginRight: 8,
  },
  noQRCodesContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  noQRCodesText: {
    fontSize: 18,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 20,
  },
  generateQRButton: {
    backgroundColor: '#00F0B2',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  generateQRButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

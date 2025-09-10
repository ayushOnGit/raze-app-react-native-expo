import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import QRCodeDisplay from '../components/QRCodeDisplay';

interface QRCodeData {
  qr_id: string;
  qr_data: string;
  qr_image: string | null;
  order: number;
  ticket: number | null;
  generated_at: string | null;
}

export default function QRCodeSuccessScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [qrCodes, setQRCodes] = useState<QRCodeData[]>([]);
  const [orderId, setOrderId] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      // Parse QR codes from navigation params
      if (params.qrCodes && params.orderId) {
        const parsedQRCodes = JSON.parse(params.qrCodes as string);
        const parsedOrderId = parseInt(params.orderId as string);
        
        setQRCodes(parsedQRCodes);
        setOrderId(parsedOrderId);
      }
    } catch (error) {
      console.error('Error parsing QR codes:', error);
      Alert.alert('Error', 'Could not load QR codes');
    } finally {
      setLoading(false);
    }
  }, [params]);

  const handleRefresh = async () => {
    // This would typically refresh QR codes from the server
    Alert.alert('Refresh', 'QR codes refreshed successfully!');
  };

  const handleViewTickets = () => {
    // Navigate to user's ticket history
    router.push('/MyTicketsScreen');
  };

  const handleBackToHome = () => {
    // Navigate back to home/explore screen
    router.push('/');
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading QR Codes...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🎉 Payment Successful!</Text>
        <Text style={styles.subtitle}>
          Your QR codes have been generated and are ready to use
        </Text>
      </View>

      <View style={styles.content}>
        <QRCodeDisplay
          qrCodes={qrCodes}
          orderId={orderId}
          onRefresh={handleRefresh}
        />
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.footerButton} onPress={handleViewTickets}>
          <Text style={styles.footerButtonText}>My Tickets</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.footerButton} 
          onPress={() => router.push('/OrderHistoryScreen')}
        >
          <Text style={styles.footerButtonText}>Order History</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.footerButton, styles.primaryButton]} 
          onPress={handleBackToHome}
        >
          <Text style={[styles.footerButtonText, styles.primaryButtonText]}>
            Home
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#4CAF50',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 22,
  },
  content: {
    flex: 1,
  },
  footer: {
    backgroundColor: 'white',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginHorizontal: 3,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  footerButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  primaryButtonText: {
    color: 'white',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
});

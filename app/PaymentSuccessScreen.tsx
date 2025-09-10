import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function PaymentSuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.successIconContainer}>
          <LinearGradient
            colors={['#00F0B2', '#00C896']}
            style={styles.successIconGradient}
          >
            <Feather name="check" size={60} color="#000" />
          </LinearGradient>
        </View>

        {/* Success Message */}
        <Text style={styles.successTitle}>Payment Successful!</Text>
        <Text style={styles.successSubtitle}>
          Your ticket has been booked successfully
        </Text>

        {/* Event Details */}
        <View style={styles.eventDetailsCard}>
          <Text style={styles.eventTitle}>Brightlight Music Festival</Text>
          <View style={styles.eventDetailRow}>
            <Feather name="calendar" size={16} color="#00F0B2" />
            <Text style={styles.eventDetailText}>12 - 14 March 2025</Text>
          </View>
          <View style={styles.eventDetailRow}>
            <Feather name="map-pin" size={16} color="#00F0B2" />
            <Text style={styles.eventDetailText}>Mumbai</Text>
          </View>
          <View style={styles.eventDetailRow}>
            <Feather name="credit-card" size={16} color="#00F0B2" />
            <Text style={styles.eventDetailText}>₹2,310 Paid</Text>
          </View>
        </View>

        {/* Ticket ID */}
        <View style={styles.ticketIdContainer}>
          <Text style={styles.ticketIdLabel}>Ticket ID</Text>
          <Text style={styles.ticketId}>ID321536123124</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => router.push('/TicketQRCodeScreen')}
          >
            <LinearGradient
              colors={['#FF1D45', '#F421A5']}
              style={styles.primaryButtonGradient}
            >
              <Feather name="smartphone" size={20} color="#fff" style={{ marginRight: 8 }} />
              <Text style={styles.primaryButtonText}>View Ticket</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => router.push('/ForYouCard')}
          >
            <Text style={styles.secondaryButtonText}>Book More Events</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#181C17',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  successIconContainer: {
    marginBottom: 32,
  },
  successIconGradient: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successTitle: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Ruda-SemiBold',
    marginBottom: 8,
    textAlign: 'center',
  },
  successSubtitle: {
    color: '#B0B0B0',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
    textAlign: 'center',
    marginBottom: 40,
  },
  eventDetailsCard: {
    backgroundColor: '#232323',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    marginBottom: 24,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Ruda-SemiBold',
    marginBottom: 16,
    textAlign: 'center',
  },
  eventDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  eventDetailText: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
    marginLeft: 12,
  },
  ticketIdContainer: {
    backgroundColor: 'rgba(0, 240, 178, 0.1)',
    borderRadius: 12,
    padding: 16,
    width: '100%',
    marginBottom: 40,
    alignItems: 'center',
  },
  ticketIdLabel: {
    color: '#00F0B2',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
    marginBottom: 4,
  },
  ticketId: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Ruda-SemiBold',
    letterSpacing: 1,
  },
  buttonContainer: {
    width: '100%',
    gap: 16,
  },
  primaryButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  primaryButtonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  primaryButtonText: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Ruda-SemiBold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#00F0B2',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  secondaryButtonText: {
    color: '#00F0B2',
    fontSize: 18,
    fontFamily: 'Ruda-SemiBold',
  },
}); 
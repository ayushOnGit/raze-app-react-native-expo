import { Feather } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import React, { useState, useEffect } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View, ActivityIndicator } from 'react-native';
import MockEventDetailsService from '../services/mockEventDetailsService';
import { EventDetails } from '../data/eventDetailsData';

const CheckoutScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [priceExpanded, setPriceExpanded] = useState(true);
  const [termsExpanded, setTermsExpanded] = useState(false);
  const [eventDetails, setEventDetails] = useState<EventDetails | null>(null);
  const [loading, setLoading] = useState(true);

  // Extract data from navigation params
  const standardQuantity = Number(params.standardQuantity) || 0;
  const premiumQuantity = Number(params.premiumQuantity) || 0;
  const budgetQuantity = Number(params.budgetQuantity) || 0;
  const totalPrice = Number(params.totalPrice) || 0;
  const standardPrice = Number(params.standardPrice) || 0;
  const premiumPrice = Number(params.premiumPrice) || 0;
  const budgetPrice = Number(params.budgetPrice) || 0;

  const totalTickets = standardQuantity + premiumQuantity + budgetQuantity;

  useEffect(() => {
    // Get event data from params
    const eventData = params.eventData ? JSON.parse(params.eventData as string) : null;
    console.log('CheckoutScreen received event data:', eventData);
    
    if (eventData) {
      const details = MockEventDetailsService.getEventDetails(eventData);
      console.log('CheckoutScreen using event details:', details.title);
      setEventDetails(details);
    }
    setLoading(false);
  }, [params]);

  const handleMakePayment = () => {
    console.log('Make Payment pressed - navigating to RazorpayWebView');
    router.push('/RazorpayWebView');
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#00F0B2" />
            <Text style={{ color: '#fff', marginTop: 16 }}>Loading event details...</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Fixed Back Button */}
        <TouchableOpacity style={styles.fixedBackButton} onPress={() => router.back()}>
          <Feather name="arrow-left" size={28} color="#B0B0B0" />
        </TouchableOpacity>

        <ScrollView contentContainerStyle={{ paddingBottom: 120, paddingTop: 80, flexGrow: 1, justifyContent: 'center' }} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={{ marginBottom: 16 }}>
            <Text style={[styles.headerTitle, { alignSelf: 'flex-start', marginLeft: 8 }]}>Checkout</Text>
          </View>

          {/* Event Card */}
          <View style={styles.eventCard}>
            <Image 
              source={eventDetails?.imageUrl ? { uri: eventDetails.imageUrl } : (eventDetails?.image || require('../assets/images/festcard.jpg'))} 
              style={styles.eventImage} 
            />
            <View style={styles.eventOverlay} />
            <View style={styles.eventContent}>
              <Text style={styles.eventTitle}>{eventDetails?.title || 'Event Title'}</Text>
              <View style={styles.eventRow}>
                <Feather name="calendar" size={14.84} color="#fff" style={{ marginRight: 6 }} />
                <Text style={styles.eventInfo}>{eventDetails?.date || 'Date TBD'}</Text>
              </View>
              <View style={styles.eventRow}>
                <Feather name="map-pin" size={14.84} color="#fff" style={{ marginRight: 6 }} />
                <Text style={styles.eventInfo}>{eventDetails?.location || 'Location TBD'}</Text>
                <Feather name="music" size={14.84} color="#fff" style={{ marginLeft: 12, marginRight: 6 }} />
                <Text style={styles.eventInfo}>{eventDetails?.type || 'Event Type'}</Text>
              </View>
            </View>
          </View>

          {/* Ticket Number with underline */}
          <View style={styles.ticketNumberContainer}>
            <Text style={styles.ticketNumber}>
              TICKET NUMBER : <Text style={styles.ticketNumberValue}>ID321536123124</Text>
            </Text>
            <View style={styles.ticketNumberUnderline} />
          </View>

          {/* Price Details */}
          <View style={styles.priceDetailsCard}>
            <View style={styles.priceDetailsSection}>
              <TouchableOpacity style={styles.priceDetailsHeader} onPress={() => setPriceExpanded(v => !v)}>
                <View style={styles.priceHeaderLeft}>
                  <Feather name="tag" size={12} color="#B0B0B0" style={{ marginRight: 8, width: 12, height: 12 }} />
                  <Text style={styles.priceDetailsTitle}>Price Details</Text>
                </View>
              </TouchableOpacity>
              
              <View style={styles.totalAmountRow}>
                <Text style={styles.totalAmountText}>TOTAL AMOUNT : ₹{totalPrice}</Text>
                <TouchableOpacity onPress={() => setPriceExpanded(v => !v)}>
                  <Feather name={priceExpanded ? 'chevron-up' : 'chevron-down'} size={20} color="#00F0FF" />
                </TouchableOpacity>
              </View>
              
              {priceExpanded && (
                <View style={styles.priceDetailsBox}>
                  <View style={styles.priceRow}>
                    <Text style={styles.priceLabel}>Total Tickets</Text>
                    <Text style={styles.priceValue}>{totalTickets}</Text>
                  </View>
                  
                  {standardQuantity > 0 && (
                    <View style={styles.priceRow}>
                      <Text style={styles.priceLabel}>Standard Event ({standardQuantity} × ₹2200)</Text>
                      <Text style={styles.priceValue}>₹{standardPrice}</Text>
                    </View>
                  )}
                  
                  {premiumQuantity > 0 && (
                    <View style={styles.priceRow}>
                      <Text style={styles.priceLabel}>Premium Event ({premiumQuantity} × ₹5000)</Text>
                      <Text style={styles.priceValue}>₹{premiumPrice}</Text>
                    </View>
                  )}
                  
                  {budgetQuantity > 0 && (
                    <View style={styles.priceRow}>
                      <Text style={styles.priceLabel}>Budget Event ({budgetQuantity} × ₹800)</Text>
                      <Text style={styles.priceValue}>₹{budgetPrice}</Text>
                    </View>
                  )}
                  
                  <View style={styles.priceRow}>
                    <Text style={styles.priceLabel}>Platform Fee & Taxes</Text>
                    <Text style={styles.priceValue}>₹22.5 × {totalTickets}</Text>
                  </View>
                  
                  <View style={styles.priceRow}>
                    <Text style={styles.priceLabel}>Coupon Discount</Text>
                    <Text style={[styles.priceValue, { color: '#7CFFB2' }]}>-₹112</Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* Terms & Conditions */}
          <TouchableOpacity style={styles.sectionHeader} onPress={() => setTermsExpanded(v => !v)}>
            <Feather name="file-text" size={14.36} color="#B0B0B0" style={{ marginRight: 8, width: 11.26, height: 14.36 }} />
            <Text style={styles.sectionHeaderText}>Terms & Conditions</Text>
            <View style={{ flex: 1 }} />
            <Feather name={termsExpanded ? 'chevron-up' : 'chevron-down'} size={20} color="#00F0FF" style={{ marginLeft: 8 }} />
          </TouchableOpacity>
          {termsExpanded && (
            <View style={styles.termsBox}>
              <Text style={styles.termsText}>- No refund on cancellation.\n- Entry only with valid ticket.\n- Follow venue rules.</Text>
            </View>
          )}
        </ScrollView>

        {/* Make Payment Button */}
        <View style={styles.paymentBar}>
          <TouchableOpacity style={styles.paymentButton} onPress={handleMakePayment}>
            <Feather name="credit-card" size={32.51} color="#000" style={{ marginRight: 12, width: 32.51, height: 32.51 }} />
            <Text style={styles.paymentButtonText}>Make Payment</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#181C17',
  },
  container: {
    flex: 1,
    backgroundColor: '#181C17',
  },
  fixedBackButton: {
    position: 'absolute',
    top: 60,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    marginBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 26,
    fontFamily: 'Ruda-SemiBold',
    marginLeft: 4,
  },
  eventCard: {
    marginHorizontal: 32,
    marginBottom: 18,
    marginTop: 16,
    borderRadius: 16,
    overflow: 'hidden',
    position: 'relative',
    height: 207,
    width: 410,
    alignSelf: 'center',
    backgroundColor: '#4A2A6A',
    justifyContent: 'flex-end',
  },
  eventImage: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
    resizeMode: 'cover',
    opacity: 0.7,
  },
  eventOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(100,0,150,0.3)',
  },
  eventContent: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: 16,
  },
  eventTitle: {
    color: '#fff',
    fontSize: 24.59,
    lineHeight: 38.3,
    fontFamily: 'Ruda-SemiBold',
    marginBottom: 6,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  eventInfo: {
    color: '#fff',
    fontSize: 16.62,
    fontFamily: 'Ruda-Regular',
    marginRight: 4,
  },
  ticketNumberContainer: {
    marginHorizontal: 18,
    marginBottom: 24,
    marginTop: 2,
  },
  ticketNumber: {
    color: '#B0B0B0',
    fontSize: 14,
    lineHeight: 19.53, // 139.5% of 14px
    letterSpacing: -0.07, // -0.5% of 14px
    fontFamily: 'Ruda-SemiBold',
  },
  ticketNumberValue: {
    color: '#00F0FF',
    fontFamily: 'Ruda-SemiBold',
  },
  ticketNumberUnderline: {
    height: 1,
    backgroundColor: '#404040',
    marginTop: 12,
    marginHorizontal: 0,
  },
  priceDetailsCard: {
    backgroundColor: '#171717',
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  priceDetailsSection: {
    marginBottom: 0,
  },
  priceDetailsHeader: {
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  priceHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceDetailsTitle: {
    color: '#B0B0B0',
    fontSize: 16,
    lineHeight: 24, // 150% of 16px
    letterSpacing: -0.08, // -0.5% of 16px
    fontFamily: 'Ruda-Regular',
  },
  totalAmountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#404040',
    marginHorizontal: 0,
  },
  totalAmountText: {
    color: '#fff',
    fontSize: 16,
    lineHeight: 22.24, // 139.5% of 16px
    letterSpacing: -0.08, // -0.5% of 16px
    fontFamily: 'Ruda-SemiBold',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginTop: 8,
  },
  sectionHeaderText: {
    color: '#B0B0B0',
    fontSize: 16,
    fontFamily: 'Ruda-Regular',
    marginRight: 8,
  },
  sectionHeaderTextBold: {
    color: '#fff',
    fontSize: 16,
    fontFamily: 'Ruda-SemiBold',
    marginRight: 8,
  },
  priceDetailsBox: {
    backgroundColor: 'transparent',
    marginHorizontal: 18,
    marginTop: 8,
    paddingVertical: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  priceLabel: {
    color: '#B0B0B0',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
  },
  priceValue: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
  },
  termsBox: {
    backgroundColor: '#232323',
    borderRadius: 12,
    marginHorizontal: 16,
    marginBottom: 8,
    padding: 14,
  },
  termsText: {
    color: '#B0B0B0',
    fontSize: 14,
    lineHeight: 21, // 150% of 14px
    letterSpacing: -0.07, // -0.5% of 14px
    fontFamily: 'Ruda-Regular',
  },
  paymentBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#00F0B2',
    padding: 0,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  paymentButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  paymentButtonText: {
    color: '#000',
    fontSize: 24.38,
    fontFamily: 'Ruda-SemiBold',
  },
});

export default CheckoutScreen;
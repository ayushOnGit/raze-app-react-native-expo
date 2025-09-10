import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import TicketDividerSVG from '../components/TicketDividerSVG';

const TicketQRCodeScreen = () => {
  return (
    <LinearGradient
      colors={['#171717', '#000000']}
      locations={[0, 1]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={[styles.safeArea, { paddingHorizontal: 16 }]}>
        {/* Close Button */}
        <TouchableOpacity style={styles.closeButton}>
          <Feather name="x" size={32} color="#7C7C7C" />
        </TouchableOpacity>
        {/* Event Title */}
        <Text style={styles.title}>Brightlight Music Festival</Text>
        {/* Gradient Ticket Card */}
        <View style={styles.ticketCardGradient}>
          <View style={styles.ticketCard}>
            <View style={{padding: 8}}>
              <Image source={require('../assets/images/Code.png')} style={styles.qrImage} />
            </View>
            <Text style={styles.qrInstruction}>Show this code to the gatekeeper</Text>
            <TicketDividerSVG style={styles.tearLine} />
            <View style={styles.detailsSection}>
              <Text style={styles.detailsTitle}>Brightlight Music Festival</Text>
              <View style={styles.detailRow}><Text style={styles.detailLabel}>Location</Text><Text style={styles.detailValue}>Mumbai</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailLabel}></Text><Text style={styles.detailValueLink}>XYZ Ground, area name</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailLabel}>Date</Text><Text style={styles.detailValue}>12 - 14 March 2025</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailLabel}>Count</Text><Text style={styles.detailValue}>1</Text></View>
              <View style={styles.detailRow}><Text style={styles.detailLabel}>Cost</Text><Text style={styles.detailValue}>₹00</Text></View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#040404',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  closeButton: {
    position: 'absolute',
    top: 60,
    right: 24,
    zIndex: 10,
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontFamily: 'Ruda-SemiBold',
    marginTop: 100,
    marginBottom: 50,
    alignSelf: 'center',
    textAlign: 'center',
  },
  qrCard: {
    backgroundColor: '#1F1F1F',
    borderRadius: 0,
    padding: 32,
    alignItems: 'center',
    marginBottom: 0,
    width: 370,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 4,
  },
  qrImage: {
    width: 256,
    height: 256,
    borderRadius: 20,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderWidth: 4,
    borderColor: '#fff',
  },
  qrInstruction: {
    color: '#7C8DB5',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
    marginTop: 8,
    textAlign: 'center',
  },
  dottedDividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 12,
    width: 370,
    alignSelf: 'center',
    justifyContent: 'center',
  },
  dottedDivider: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  dottedDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#232323',
    marginHorizontal: 2,
  },
  dottedDividerLeftDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#181C17',
    marginRight: -12,
    borderWidth: 8,
    borderColor: '#232323',
  },
  dottedDividerRightDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#181C17',
    marginLeft: -12,
    borderWidth: 8,
    borderColor: '#232323',
  },
  detailsCard: {
    backgroundColor: '#1F1F1F',
    borderRadius: 0,
    padding: 24,
    width: 370,
    alignSelf: 'center',
    marginTop: 0,
    marginBottom: 24,
  },
  detailsTitle: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Ruda-SemiBold',
    lineHeight: 24,
    letterSpacing: 0,
    marginBottom: 16,
    textAlign: 'left',
  },
  detailRow: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  detailLabel: {
    color: '#7C8DB5',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
    lineHeight: 18,
    letterSpacing: 0,
    width: 90,
  },
  detailValue: {
    color: '#fff',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
    lineHeight: 18,
    letterSpacing: 0,
    flex: 1,
  },
  detailValueLink: {
    color: '#7C8DB5',
    fontSize: 14,
    fontFamily: 'Ruda-Regular',
    lineHeight: 18,
    letterSpacing: 0,
    flex: 1,
    textDecorationLine: 'underline',
  },
  tearLine: {
    width: 379,
    height: 60,
    alignSelf: 'center',
    marginVertical: 5,
    resizeMode: 'contain',
  },
  tearLineWrapper: {
    width: 370,
    height: 24,
    backgroundColor: '#000',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ticketCardGradient: {
    width: 375,
    height: 650,
    alignSelf: 'center',
    marginTop: 0,
    marginBottom: 24,
    marginHorizontal: 16,
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ticketCard: {
    flex: 1,
    backgroundColor: '#1F1F1F',
    paddingTop: 32,
    paddingBottom: 32,
    paddingLeft: 0,
    paddingRight: 0,
    alignItems: 'center',
  },
  detailsSection: {
    width: '100%',
    padding: 24,
    alignItems: 'flex-start',
  },
});

export default TicketQRCodeScreen;
import { Image } from 'expo-image';
import { Platform, StyleSheet, TouchableOpacity, View, Text, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import SideDrawer from '@/components/SideDrawer';

export default function HomeScreen() {
  const router = useRouter();
  const [isDrawerVisible, setIsDrawerVisible] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      <LinearGradient
        colors={['#1a1a1a', '#2d2d2d']}
        style={styles.header}
      >
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => {
            console.log('Menu button pressed');
            setIsDrawerVisible(true);
          }}
        >
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.title}>Raze Events</Text>
          <Text style={styles.subtitle}>Your Ultimate Event Experience</Text>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        <View style={styles.quickActions}>
          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => router.push('/explore')}
          >
            <LinearGradient
              colors={['#00F0B2', '#00D4AA']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>🎫</Text>
              <Text style={styles.actionTitle}>Explore Events</Text>
              <Text style={styles.actionSubtitle}>Discover amazing events</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => router.push('/OrderHistoryScreen')}
          >
            <LinearGradient
              colors={['#FF6B6B', '#FF5252']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionTitle}>Order History</Text>
              <Text style={styles.actionSubtitle}>View your tickets & QR codes</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => router.push('/MyTicketsScreen')}
          >
            <LinearGradient
              colors={['#4ECDC4', '#44A08D']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>🎟️</Text>
              <Text style={styles.actionTitle}>My Tickets</Text>
              <Text style={styles.actionSubtitle}>Manage your tickets</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionCard}
            onPress={() => router.push('/RazorpayWebView')}
          >
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.actionGradient}
            >
              <Text style={styles.actionIcon}>💳</Text>
              <Text style={styles.actionTitle}>Payment</Text>
              <Text style={styles.actionSubtitle}>Make secure payments</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View style={styles.features}>
          <Text style={styles.featuresTitle}>Why Choose Raze?</Text>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>🔐</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Secure QR Codes</Text>
              <Text style={styles.featureDescription}>Unique QR codes for each ticket with advanced security</Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>⚡</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Instant Verification</Text>
              <Text style={styles.featureDescription}>Quick and easy ticket verification at events</Text>
            </View>
          </View>
          <View style={styles.featureItem}>
            <Text style={styles.featureIcon}>📱</Text>
            <View style={styles.featureText}>
              <Text style={styles.featureTitle}>Mobile First</Text>
              <Text style={styles.featureDescription}>Optimized for mobile devices with offline support</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Side Drawer */}
      <SideDrawer 
        isVisible={isDrawerVisible} 
        onClose={() => {
          console.log('Closing drawer');
          setIsDrawerVisible(false);
        }} 
      />
      
      {/* Debug indicator */}
      {isDrawerVisible && (
        <View style={styles.debugIndicator}>
          <Text style={styles.debugText}>Drawer is open</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  menuIcon: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  quickActions: {
    marginBottom: 30,
  },
  actionCard: {
    marginBottom: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  actionGradient: {
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  features: {
    backgroundColor: '#2d2d2d',
    padding: 20,
    borderRadius: 12,
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 16,
    textAlign: 'center',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  debugIndicator: {
    position: 'absolute',
    top: 100,
    right: 20,
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
  },
  debugText: {
    color: 'white',
    fontSize: 12,
  },
});
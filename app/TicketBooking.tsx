import { useRouter, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import PriceSelector from '../components/PriceSelector';

export default function TicketBooking() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [standardQuantity, setStandardQuantity] = useState(1);
  const [premiumQuantity, setPremiumQuantity] = useState(1);
  const [budgetQuantity, setBudgetQuantity] = useState(1);

  // Get event data from params
  const eventData = params.eventData ? JSON.parse(params.eventData as string) : null;

  const handleStandardQuantityChange = (newQuantity: number) => {
    setStandardQuantity(newQuantity);
  };

  const handlePremiumQuantityChange = (newQuantity: number) => {
    setPremiumQuantity(newQuantity);
  };

  const handleBudgetQuantityChange = (newQuantity: number) => {
    setBudgetQuantity(newQuantity);
  };

  const calculateTotal = () => {
    return (2200 * standardQuantity) + (5000 * premiumQuantity) + (800 * budgetQuantity);
  };

  const handleProceedToCheckout = () => {
    const total = calculateTotal();
    console.log(`Proceeding to checkout with:`);
    console.log(`Standard: ${standardQuantity} × ₹2200 = ₹${2200 * standardQuantity}`);
    console.log(`Premium: ${premiumQuantity} × ₹5000 = ₹${5000 * premiumQuantity}`);
    console.log(`Budget: ${budgetQuantity} × ₹800 = ₹${800 * budgetQuantity}`);
    console.log(`Total: ₹${total}`);
    
    // Pass the data to the next screen
    router.push({
      pathname: '/CheckoutScreen',
      params: {
        eventData: eventData ? JSON.stringify(eventData) : null,
        standardQuantity,
        premiumQuantity,
        budgetQuantity,
        totalPrice: total,
        standardPrice: 2200 * standardQuantity,
        premiumPrice: 5000 * premiumQuantity,
        budgetPrice: 800 * budgetQuantity
      }
    });
  };

  return (
    <View style={styles.container}>
      {/* Three Price Selector Cards */}
      <View style={styles.centerContainer}>
        {/* Standard Event Category */}
        <View style={styles.categorySection}>
          <Text style={styles.categoryTitle}>Standard Event (₹2200)</Text>
          <PriceSelector 
            price={2200}
            onQuantityChange={handleStandardQuantityChange}
            initialQuantity={standardQuantity}
          />
        </View>

        {/* Premium Event Category */}
        <View style={styles.categorySection}>
          <Text style={styles.categoryTitle}>Premium Event (₹5000)</Text>
          <PriceSelector 
            price={5000}
            onQuantityChange={handlePremiumQuantityChange}
            initialQuantity={premiumQuantity}
          />
        </View>

        {/* Budget Event Category */}
        <View style={styles.categorySection}>
          <Text style={styles.categoryTitle}>Budget Event (₹800)</Text>
          <PriceSelector 
            price={800}
            onQuantityChange={handleBudgetQuantityChange}
            initialQuantity={budgetQuantity}
          />
        </View>


      </View>

      {/* Proceed Button */}
      <View style={styles.paymentBar}>
        <TouchableOpacity style={styles.paymentButton} onPress={handleProceedToCheckout}>
          <Text style={styles.paymentButtonText}>Proceed to Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  categorySection: {
    marginBottom: 20,
    width: '100%',
  },
  categoryTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 12,
    fontFamily: 'Ruda-SemiBold',
    textAlign: 'center',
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
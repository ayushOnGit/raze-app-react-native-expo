import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import PriceSelector from '../components/PriceSelector';

export default function PriceSelectorDemo() {
  const [standardQuantity, setStandardQuantity] = useState(1);
  const [premiumQuantity, setPremiumQuantity] = useState(1);
  const [budgetQuantity, setBudgetQuantity] = useState(1);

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

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Price Selector Component Demo</Text>
        <Text style={styles.subtitle}>Interactive ticket booking component</Text>
        
        {/* Standard Event Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Standard Event (₹2200)</Text>
          <PriceSelector 
            price={2200}
            onQuantityChange={handleStandardQuantityChange}
            initialQuantity={standardQuantity}
          />
        </View>

        {/* Premium Event Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Premium Event (₹5000)</Text>
          <PriceSelector 
            price={5000}
            onQuantityChange={handlePremiumQuantityChange}
            initialQuantity={premiumQuantity}
          />
        </View>

        {/* Budget Event Category */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Budget Event (₹800)</Text>
          <PriceSelector 
            price={800}
            onQuantityChange={handleBudgetQuantityChange}
            initialQuantity={budgetQuantity}
          />
        </View>

        {/* Total Price Display */}
        <View style={styles.totalContainer}>
          <Text style={styles.totalText}>
            Total Price: ₹{calculateTotal()}
          </Text>
          <Text style={styles.breakdownText}>
            Standard: {standardQuantity} × ₹2200 = ₹{2200 * standardQuantity}
          </Text>
          <Text style={styles.breakdownText}>
            Premium: {premiumQuantity} × ₹5000 = ₹{5000 * premiumQuantity}
          </Text>
          <Text style={styles.breakdownText}>
            Budget: {budgetQuantity} × ₹800 = ₹{800 * budgetQuantity}
          </Text>
        </View>

        <View style={styles.instructions}>
          <Text style={styles.instructionsTitle}>Component Features:</Text>
          <Text style={styles.instructionText}>• Beautiful gradient background</Text>
          <Text style={styles.instructionText}>• Configurable price display</Text>
          <Text style={styles.instructionText}>• Interactive quantity controls</Text>
          <Text style={styles.instructionText}>• Callback for quantity changes</Text>
          <Text style={styles.instructionText}>• Minimum quantity protection</Text>
          <Text style={styles.instructionText}>• Ruda font integration</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 8,
    fontFamily: 'Ruda-SemiBold',
  },
  subtitle: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
    marginBottom: 40,
    fontFamily: 'Ruda-Regular',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 12,
    fontFamily: 'Ruda-SemiBold',
  },
  totalContainer: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 12,
    marginVertical: 20,
  },
  totalText: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    fontFamily: 'Ruda-SemiBold',
    marginBottom: 12,
  },
  breakdownText: {
    fontSize: 14,
    color: '#CCCCCC',
    textAlign: 'center',
    fontFamily: 'Ruda-Regular',
    marginBottom: 6,
  },
  instructions: {
    backgroundColor: '#1A1A1A',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  instructionsTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 12,
    fontFamily: 'Ruda-SemiBold',
  },
  instructionText: {
    fontSize: 14,
    color: '#CCCCCC',
    marginBottom: 6,
    fontFamily: 'Ruda-Regular',
  },
}); 
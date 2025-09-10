import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

interface OrderHistoryButtonProps {
  style?: any;
  showIcon?: boolean;
}

const OrderHistoryButton: React.FC<OrderHistoryButtonProps> = ({ 
  style, 
  showIcon = true 
}) => {
  const router = useRouter();

  return (
    <TouchableOpacity 
      style={[styles.button, style]}
      onPress={() => router.push('/OrderHistoryScreen')}
    >
      <LinearGradient
        colors={['#FF6B6B', '#FF5252']}
        style={styles.gradient}
      >
        {showIcon && <Text style={styles.icon}>📋</Text>}
        <Text style={styles.text}>Order History</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 8,
    overflow: 'hidden',
  },
  gradient: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 16,
    marginRight: 8,
  },
  text: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default OrderHistoryButton;

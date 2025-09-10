import React from 'react';
import { View, Text, Image, StyleSheet, ImageSourcePropType, ViewStyle } from 'react-native';

interface MoreInfoCardProps {
  iconSource: ImageSourcePropType;
  label: string;
  style?: ViewStyle;
}

const MoreInfoCard: React.FC<MoreInfoCardProps> = ({ iconSource, label, style }) => {
  return (
    <View style={[styles.card, style]}>
      <Image
        source={iconSource}
        style={styles.icon}
      />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#3D3D3D',
    backgroundColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 20.36,
    paddingRight: 121.06,
    paddingTop: 14,
    paddingBottom: 14,
    marginBottom: 16,
  },
  icon: {
    width: 20.3,
    height: 19.3,
    resizeMode: 'contain',
    marginRight: 16,
  },
  label: {
    color: '#fff',
    fontSize: 18,
    fontFamily: 'Ruda-Regular',
  },
});

export default MoreInfoCard; 
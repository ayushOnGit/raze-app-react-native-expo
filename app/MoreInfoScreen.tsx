import React from 'react';
import { View, Text } from 'react-native';
import MoreInfoCard from '../components/MoreInfoCard';
import SeatingLayout from '../components/SeatingLayout';

const MoreInfoScreen = () => {
  return (
    <View style={{ flex: 1, backgroundColor: '#181C17', paddingTop: 48 }}> 
      <SeatingLayout />
    </View>
  );
};

export default MoreInfoScreen;
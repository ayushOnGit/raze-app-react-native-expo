import React from 'react';
import { Text, TextProps } from 'react-native';

const AppText: React.FC<TextProps> = ({ style, children, ...props }) => {
  return (
    <Text style={[{ fontFamily: 'Ruda-Regular' }, style]} {...props}>
      {children}
    </Text>
  );
};

export default AppText; 
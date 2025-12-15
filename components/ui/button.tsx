import React from 'react';
import { TouchableOpacity, Text } from 'react-native';

export const Button = ({ children, ...props }: any) => {
  return <TouchableOpacity {...props}>{children}</TouchableOpacity>;
};

export const ButtonText = ({ children, ...props }: any) => {
  return <Text {...props}>{children}</Text>;
};
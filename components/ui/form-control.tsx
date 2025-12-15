import React from 'react';
import { View, Text } from 'react-native';

export const FormControl = ({ children, ...props }: any) => {
  return <View {...props}>{children}</View>;
};

export const FormControlLabel = ({ children, ...props }: any) => {
  return <View {...props}>{children}</View>;
};

export const FormControlLabelText = ({ children, ...props }: any) => {
  return <Text {...props}>{children}</Text>;
};
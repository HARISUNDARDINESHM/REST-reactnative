import React from 'react';
import { TextInput, View } from 'react-native';

export const Input = ({ children, ...props }: any) => {
  return <View {...props}>{children}</View>;
};

export const InputField = ({ ...props }: any) => {
  return <TextInput {...props} />;
};
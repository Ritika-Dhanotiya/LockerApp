import React from 'react';
import { TextInput, StyleSheet, Dimensions } from 'react-native';
import { darkGreen } from './Constants';

const { width } = Dimensions.get('window');

const Field = (props) => {
  return (
    <TextInput
      {...props}
      style={[styles.input, props.style]}
      placeholderTextColor={darkGreen}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    borderRadius: 100,
    color: darkGreen,
    paddingHorizontal: 12,
    paddingVertical: 10,
    width: width * 0.78, // responsive width
    backgroundColor: 'rgb(220,220,220)',
    marginVertical: 10,
    fontSize: 16,
  },
});

export default Field;

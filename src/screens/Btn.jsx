import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export default function Btn({ bgColor, btnLabel, textColor, Press }) {
  return (
    <TouchableOpacity
      onPress={Press}
      style={[styles.button, { backgroundColor: bgColor }]}
    >
      <Text style={[styles.text, { color: textColor }]}>{btnLabel}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 100,
    alignItems: 'center',
    width: width * 0.85, // 85% of screen width
    paddingVertical: 12,
    marginVertical: 10,
  },
  text: {
    fontSize: 25,
    fontWeight: 'bold',
  },
});

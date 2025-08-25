import React from 'react';
import { View, ImageBackground, StyleSheet } from 'react-native';


const Background = ({ children }) => {
  return (
    <ImageBackground 
      source={require('../assets/leaves.jpeg')} 
      style={styles.background}
    >
      <View style={styles.overlay}>
        {children}
      </View>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    height: '100%',
    width: '100%',
  },
  overlay: {
    flex: 1,
    position: 'absolute',
    height: '100%',
    width: '100%',
  }
});

export default Background;

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Background from './Background';
import Btn from './Btn';
import { darkGreen, green } from './Constants';

const { width, height } = Dimensions.get('window');

const Home = (props) => {
  return (
    <Background>
      <View style={styles.container}>
        <Text style={styles.title}>Let's start</Text>
        <Text style={styles.title}>Coding</Text>
        <Btn
          bgColor={green}
          textColor='white'
          btnLabel="Login"
          Press={() => props.navigation.navigate("Login")}
        />
        <Btn
          bgColor='white'
          textColor={darkGreen}
          btnLabel="Signup"
          Press={() => props.navigation.navigate("Signup")}
        />
      </View>
    </Background>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: width * 0.1, 
    marginTop: height * 0.15,      
    alignItems: 'center',
  },
  title: {
    color: 'white',
    fontSize: width * 0.12, 
    marginBottom: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default Home;

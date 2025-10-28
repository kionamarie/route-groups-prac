import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { Link } from 'expo-router';

const index = () => {

  return (
    <View style={styles.container}>
        <Link href={"/drawer_a"} style=
        {[styles.enterButton, styles.enterButtonText]}>Enter</Link>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'darkolivegreen', // Background color
    alignItems: 'center',
    justifyContent: 'center',
  },
  enterButton: {
    height: 100,
    width: 200,
    backgroundColor: 'floralwhite', // Button color
    borderWidth: 2,
    borderColor: 'darkgoldenrod',
    paddingVertical: 20,
    paddingHorizontal: 45,
    borderRadius: 8,
  },
  enterButtonText: {
    fontSize: 40,
    color: 'goldenrod', // Button text color
    fontWeight: 'bold',
  },
});
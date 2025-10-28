import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const drawer_d = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>drawer d</Text>
    </View>
  )
}

export default drawer_d

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'yellow',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        color: 'floralwhite',
        fontSize: 32,
        fontWeight: 'bold'
    }
})
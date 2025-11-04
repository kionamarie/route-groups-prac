import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { Audio } from 'expo-av';

const bird = require('../../assets/sounds/birds.mp3')
const cat = require('../../assets/sounds/cat.mp3')

const sounds = [
  { name: 'Bird', soundFile: bird },
  { name: 'Cat', soundFile: cat },
];

const playSound = async (soundFile) => {
    try {
      const { sound } = await Audio.Sound.createAsync(soundFile);
      await sound.playAsync();

      setTimeout(() => {
        sound.unloadAsync();
      }, 5000);

    }
    catch (error) {
      console.error('Error playing sound:', error);
    }
  }

const drawer_a = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Animal Sounds</Text>
      {sounds.map((animal) => (
      <TouchableOpacity
        key={animal.name}
        style={styles.button}
        onPress={() => playSound(animal.soundFile)}
      >
      <Text style={styles.buttonText}>{animal.name}</Text>
      </TouchableOpacity>
      ))}
    </View>
  )
}

export default drawer_a

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'darkolivegreen',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        color: 'floralwhite',
        fontSize: 32,
        fontWeight: 'bold'
    },
    button: {
      height: 100,
      width: 150,
      backgroundColor: 'floralwhite', // Button color
      borderWidth: 2,
      borderColor: 'darkgoldenrod',
      paddingVertical: 25,
      paddingHorizontal: 45,
      borderRadius: 8,
    },
    buttonText: {
      fontSize: 30,
      color: 'goldenrod', // Button text color
      fontWeight: 'bold',
    },
})
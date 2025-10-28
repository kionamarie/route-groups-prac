import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Entypo from '@expo/vector-icons/Entypo';
import Fontisto from '@expo/vector-icons/Fontisto';

const _layout = () => {

  return (
      <Tabs screenOptions={{ headerShown: false }}>
        <Tabs.Screen name="blue_tab" options={{
            title: 'Blue Tab',
            tabBarIcon: ({color, focused}) => {
            return focused ? <Ionicons name="sunny" size={24} color="black" />
            : <Ionicons name="sunny-outline" size={24} color="black" />}
        }}/>
        <Tabs.Screen name="red_tab" options={{
            title: 'Red Tab',
            tabBarIcon: ({color, focused}) => {
            return focused ? <FontAwesome name="cloud" size={24} color="black" />
            : <Entypo name="icloud" size={24} color="black" />}        }}/>
        <Tabs.Screen name="green_tab" options={{
            title: 'Green Tab',
            tabBarIcon: ({color, focused}) => {
            return focused ? <Fontisto name="snowflake-2" size={24} color="black" />
            : <Fontisto name="snowflake" size={24} color="black" />}        }}/>
      </Tabs>

  );
}; 

export default _layout;


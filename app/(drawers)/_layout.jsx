import { StyleSheet, Text, View } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { DrawerContentScrollView, DrawerItem, DrawerItemList } from '@react-navigation/drawer';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

const _layout = () => {
  return (
    <Drawer
    drawerContent={(props) => {
      return (
        <DrawerContentScrollView {...props}>
          <DrawerItemList {...props} />
          <DrawerItem
            label="Home"
            icon={() => (
                <FontAwesome6 name="house" size={24} color="black" />
            )}
            onPress={() => {
              props.navigation.navigate('index'); // Use the 'index' route
            }}
          />
        </DrawerContentScrollView>
      );
    }}
  >
        {/* <Drawer.Screen name="index" options={{ title: "Home" }} /> */}
        <Drawer.Screen name="(color_tabs)" options={{ title: "Color Tabs"}}></Drawer.Screen>
        <Drawer.Screen name="drawer_a" options={{ title: "Drawer A"}}></Drawer.Screen>
        <Drawer.Screen name="drawer_b" options={{ title: "Drawer B"}}></Drawer.Screen>
        <Drawer.Screen name="drawer_c" options={{ title: "Drawer C"}}></Drawer.Screen> 
        <Drawer.Screen name="hidden_tiles" options={{ title: "Hidden Tiles"}}></Drawer.Screen>  
    </Drawer>

  )
}

export default _layout;


const styles = StyleSheet.create({
  drawerItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
});

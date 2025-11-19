import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { HomeScreen } from "../screens/home/HomeScreen";
import { RootStackParams } from "./interfaces";

const Tab = createBottomTabNavigator<RootStackParams>();

function TabsNavigator() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="HomeScreen" component={HomeScreen} />
    </Tab.Navigator>
  );
}

export default TabsNavigator;

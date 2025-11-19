// navigation/RootNavigator.tsx
import { NavigationContainer } from "@react-navigation/native";
import { useAuthStore } from "../store/useAuthStore";
import StackNavigator from "./StackNavigator";
import TabsNavigator from "./TabsNavigator";

export default function RootNavigator() {
  const status = useAuthStore((state) => state.status);

  //if (status === "checking") return <SplashScreen />;

  return (
    <NavigationContainer>
      {status == "authenticated" ? <TabsNavigator /> : <StackNavigator />}
    </NavigationContainer>
  );
}

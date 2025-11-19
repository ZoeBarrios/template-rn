import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Button, View } from "react-native";
import { RootStackParams } from "../../navigation/interfaces";
import { useAuthStore } from "../../store/useAuthStore";

export const HomeScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParams>>();

  const { user, logout } = useAuthStore();

  return (
    <View>
      <Button onPress={logout} title="salir"></Button>
    </View>
  );
};

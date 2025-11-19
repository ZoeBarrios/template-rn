import { PropsWithChildren } from "react";
import { View } from "react-native";

export const MainLayout = ({ children }: PropsWithChildren) => {
  return (
    <View className="flex-1 items-center justify-center bg-white p-3">
      {children}
    </View>
  );
};

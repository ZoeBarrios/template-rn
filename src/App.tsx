import ToastManager from "toastify-react-native";
import "./global.css";
import RootNavigator from "./presentation/navigation/RootNavigator";
import { AuthProvider } from "./presentation/providers/AuthProvider";

export default function App() {
  return (
    <AuthProvider>
      <ToastManager />

      <RootNavigator />
    </AuthProvider>
  );
}

import { authUsesCases } from "@/src/config/dependencies";
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import mapAuthError from "../utils/errorMapper";

export const useAuth = () => {
  const { login: storeLogin } = useAuthStore();
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const clearError = () => setError("");

  const login = async (email: string, password: string) => {
    clearError();

    if (!email.trim() || !password.trim()) {
      setError("Por favor completa todos los campos");
      return { success: false };
    }

    setLoading(true);
    const result = await storeLogin(email, password);
    setLoading(false);

    if (!result.success && result.error) {
      setError(mapAuthError(result.error.message));
      return { success: false };
    }

    return { success: true };
  };

  const register = async (
    email: string,
    username: string,
    password: string
  ) => {
    clearError();

    if (!email.trim() || !password.trim()) {
      setError("Por favor completa todos los campos");
      return { success: false };
    }

    setLoading(true);
    const result = await authUsesCases.register(username, email, password);
    setLoading(false);

    if (!result.success && result.error) {
      console.log(result.error.message);
      setError(mapAuthError(result.error.message));

      return { success: false };
    }

    (navigation as any).navigate("LoginScreen");

    return { success: true };
  };

  return {
    login,
    register,
    loading,
    error,
  };
};

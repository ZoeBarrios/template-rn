import { useAuth } from "@/src/presentation/hooks/useAuth";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { MainLayout } from "../../layouts/MainLayout";
import { RootStackParams } from "../../navigation/interfaces";

import { Pressable, StatusBar, Text, View } from "react-native";

import { Input } from "../../components/ui/Input";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { useEffect } from "react";
import { Toast } from "toastify-react-native";
import { loginSchema, LoginSchema } from "../../schemas/auth.schema";

type NavigationProp = NativeStackNavigationProp<RootStackParams>;

export default function LoginScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { login, loading, error } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (error) {
      Toast.error(error);
    }
  }, [error]);

  const onSubmit = async (data: LoginSchema) => {
    await login(data.email.toLowerCase(), data.password);
  };

  const goToRegister = () => {
    navigation.navigate("RegisterScreen");
  };

  return (
    <MainLayout>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f9ff" />

      <View className="items-center mb-12">
        <View className="bg-main p-6 rounded-full mb-6 shadow-sm">
          <MaterialCommunityIcons
            name="cards-playing"
            size={60}
            color="white"
          />
        </View>
        <Text className="font-poppins-bold text-3xl text-neutral-800 mb-2">
          Bienvenido
        </Text>
        <Text className="font-inter text-neutral-600 text-center text-base">
          Inicia sesión en tu cuenta para continuar
        </Text>
      </View>

      <View className="gap-6 w-5/6">
        {/* EMAIL */}
        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              label="Email"
              placeholder="Ingresa tu email"
              value={field.value}
              onChange={field.onChange}
              keyboard="email-address"
              icon="email"
              error={fieldState.error?.message}
            />
          )}
        />

        {/* PASSWORD */}
        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <Input
              label="Contraseña"
              placeholder="Ingresa tu contraseña"
              value={field.value}
              onChange={field.onChange}
              secureTextEntry
              icon="lock"
              error={fieldState.error?.message}
            />
          )}
        />

        <View className="items-end">
          <Pressable>
            <Text className="font-inter-medium text-neutral-600 text-sm">
              ¿Olvidaste tu contraseña?
            </Text>
          </Pressable>
        </View>

        <Pressable
          onPress={handleSubmit(onSubmit)}
          disabled={loading}
          className={`rounded-xl py-4 px-6 shadow-lg ${
            loading ? "bg-neutral-400" : "bg-second"
          }`}
        >
          <View className="flex-row items-center justify-center gap-2">
            {loading && (
              <MaterialCommunityIcons name="loading" size={20} color="white" />
            )}
            <Text className="font-inter-semibold text-white text-base">
              {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Text>
          </View>
        </Pressable>

        <View className="flex-row items-center my-4">
          <View className="flex-1 h-px bg-neutral-300" />
          <Text className="font-inter-medium mx-4 text-neutral-500">O</Text>
          <View className="flex-1 h-px bg-neutral-300" />
        </View>

        <Pressable
          disabled={loading}
          className="rounded-xl py-4 px-6 border-2 border-neutral-300 bg-white"
        >
          <View className="flex-row items-center justify-center gap-3">
            <MaterialCommunityIcons name="google" size={20} color="#4285F4" />
            <Text className="font-inter-semibold text-neutral-700 text-base">
              Continuar con Google
            </Text>
          </View>
        </Pressable>
      </View>

      <View className="flex-row items-center justify-center mt-8 gap-2">
        <Text className="font-inter text-neutral-600">
          ¿No tienes una cuenta?
        </Text>
        <Pressable onPress={goToRegister}>
          <Text className="font-inter-semibold text-second">Regístrate</Text>
        </Pressable>
      </View>
    </MainLayout>
  );
}

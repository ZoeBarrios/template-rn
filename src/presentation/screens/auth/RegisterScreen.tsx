import { useAuth } from "@/src/presentation/hooks/useAuth";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Pressable, StatusBar, Text, View } from "react-native";
import { Toast } from "toastify-react-native";
import { Input } from "../../components/ui/Input";
import { MainLayout } from "../../layouts/MainLayout";
import { RootStackParams } from "../../navigation/interfaces";
import { registerSchema, RegisterSchema } from "../../schemas/auth.schema";

type NavigationProp = NativeStackNavigationProp<RootStackParams>;

export default function RegisterScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { loading, error, register } = useAuth();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (error) {
      Toast.error(error);
    }
  }, [error]);

  const handleRegister = async (data: RegisterSchema) => {
    await register(data.email, data.username, data.password);
  };

  const goToLogin = () => {
    navigation.navigate("LoginScreen");
  };

  return (
    <MainLayout>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f9ff" />

      {/* Header Section */}
      <View className="items-center mb-8">
        <View className="bg-main p-6 rounded-full mb-4 shadow-sm">
          <MaterialCommunityIcons name="account-plus" size={50} color="white" />
        </View>
        <Text className="font-poppins-bold text-3xl text-neutral-800 mb-2">
          Crear Cuenta
        </Text>
        <Text className="font-inter text-neutral-600 text-center text-base">
          Completa los datos para crear tu cuenta
        </Text>
      </View>

      {/* Form Section */}
      <View className="gap-4 w-5/6">
        <Controller
          name="username"
          control={control}
          render={({ field }) => (
            <Input
              label="Usuario"
              placeholder="Ingresa tu usuario"
              value={field.value}
              onChange={field.onChange}
              icon="account"
              error={errors.username?.message}
            />
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <Input
              label="Email"
              placeholder="Ingresa tu email"
              value={field.value}
              onChange={field.onChange}
              keyboard="email-address"
              icon="email"
              error={errors.email?.message}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <Input
              label="Contraseña"
              placeholder="Crea una contraseña"
              value={field.value}
              onChange={field.onChange}
              secureTextEntry
              icon="lock"
              error={errors.password?.message}
            />
          )}
        />

        {/* Register Button */}
        <Pressable
          onPress={handleSubmit(handleRegister)}
          disabled={loading}
          className={`rounded-xl py-4 px-6 shadow-lg mt-4 ${
            loading ? "bg-neutral-400" : "bg-main"
          }`}
        >
          <View className="flex-row items-center justify-center gap-2">
            {loading && (
              <MaterialCommunityIcons name="loading" size={20} color="white" />
            )}
            <Text className="font-inter-semibold text-white text-base">
              {loading ? "Creando cuenta..." : "Crear Cuenta"}
            </Text>
          </View>
        </Pressable>

        {/* Divider */}
        <View className="flex-row items-center my-2">
          <View className="flex-1 h-px bg-neutral-300" />
          <Text className="font-inter-medium mx-4 text-neutral-500">O</Text>
          <View className="flex-1 h-px bg-neutral-300" />
        </View>

        {/* Google Button */}
        <Pressable
          disabled={loading}
          className="rounded-xl py-4 px-6 border-2 border-neutral-300 bg-white"
        >
          <View className="flex-row items-center justify-center gap-3">
            <MaterialCommunityIcons name="google" size={20} color="#4285F4" />
            <Text className="font-inter-semibold text-neutral-700 text-base">
              Registrarse con Google
            </Text>
          </View>
        </Pressable>
      </View>

      {/* Footer */}
      <View className="flex-row items-center justify-center mt-6 gap-2">
        <Text className="font-inter text-neutral-600">
          ¿Ya tienes una cuenta?
        </Text>
        <Pressable onPress={goToLogin}>
          <Text className="font-inter-semibold text-second">
            Iniciar Sesión
          </Text>
        </Pressable>
      </View>
    </MainLayout>
  );
}

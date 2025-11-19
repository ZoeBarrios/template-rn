import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { useState } from "react";
import {
  KeyboardTypeOptions,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

interface InputParams {
  value: string;
  label?: string;
  onChange: (text: string) => void;
  placeholder?: string;
  keyboard?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
  icon?: keyof typeof MaterialCommunityIcons.glyphMap;
  error?: string;
}

export const Input = ({
  value,
  onChange,
  placeholder,
  keyboard = "default",
  label,
  secureTextEntry = false,
  icon,
  error,
}: InputParams) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const isError = !!error;

  const borderColor = isError
    ? "border-red-500"
    : isFocused
      ? "border-primary-500"
      : "border-neutral-300";

  const iconColor = isError ? "#ef4444" : isFocused ? "#0ea5e9" : "#6b7280";

  return (
    <View className="w-full">
      {label && (
        <Text className="text-neutral-800 font-inter-medium mb-2 text-sm">
          {label}
        </Text>
      )}

      <View
        className={`relative flex-row items-center bg-white rounded-xl border-2 ${borderColor}`}
      >
        {icon && (
          <View className="pl-4">
            <MaterialCommunityIcons name={icon} size={20} color={iconColor} />
          </View>
        )}

        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#9ca3af"
          value={value}
          onChangeText={onChange}
          keyboardType={keyboard}
          autoCapitalize="none"
          secureTextEntry={secureTextEntry && !showPassword}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`flex-1 p-4 text-neutral-900 font-inter${
            icon ? "pl-2" : ""
          } ${secureTextEntry ? "pr-2" : ""}`}
        />

        {secureTextEntry && (
          <Pressable
            className="pr-4"
            onPress={() => setShowPassword(!showPassword)}
          >
            <MaterialCommunityIcons
              name={showPassword ? "eye-off" : "eye"}
              size={20}
              color={iconColor}
            />
          </Pressable>
        )}
      </View>

      {/* ⬅ TEXTO DE ERROR VALIDADO POR ZOD */}
      {isError && (
        <Text className="text-error-500 font-inter text-xs mt-1 ml-1">
          {error}
        </Text>
      )}
    </View>
  );
};

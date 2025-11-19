import React from "react";
import { Text, View } from "react-native";
import { AuthError } from "../../store/useAuthStore";

interface ErrorDisplayProps {
  error?: AuthError;
  className?: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({
  error,
  className = "",
}) => {
  if (!error) return null;

  return (
    <View
      className={`bg-red-100 p-3 rounded border-l-4 border-red-500 ${className}`}
    >
      <Text className="text-red-800 text-sm font-medium mb-1">
        {error.statusCode === 400 ? "Error de validación:" : "Error:"}
      </Text>
      {error.messages.map((msg: string, index: number) => (
        <Text key={index} className="text-red-700 text-sm leading-5">
          • {msg}
        </Text>
      ))}
      {error.statusCode !== 0 && (
        <Text className="text-red-600 text-xs mt-1 opacity-75">
          Código: {error.statusCode}
        </Text>
      )}
    </View>
  );
};

export default ErrorDisplay;

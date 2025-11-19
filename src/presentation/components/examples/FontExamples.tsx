import { Text, View } from "react-native";

// Ejemplo de cómo usar las fuentes personalizadas en tu proyecto

export const FontExamples = () => {
  return (
    <View className="p-4">
      {/* Fuentes Inter */}
      <Text className="font-inter text-lg mb-2">Inter Regular</Text>
      <Text className="font-inter-medium text-lg mb-2">Inter Medium</Text>
      <Text className="font-inter-semibold text-lg mb-2">Inter Semibold</Text>
      <Text className="font-inter-bold text-lg mb-4">Inter Bold</Text>

      {/* Fuentes Poppins */}
      <Text className="font-poppins text-lg mb-2">Poppins Regular</Text>
      <Text className="font-poppins-medium text-lg mb-2">Poppins Medium</Text>
      <Text className="font-poppins-semibold text-lg mb-2">
        Poppins Semibold
      </Text>
      <Text className="font-poppins-bold text-lg mb-4">Poppins Bold</Text>

      {/* Ejemplos de uso en UI */}
      <Text className="font-poppins-bold text-2xl text-gray-900 mb-2">
        Título Principal
      </Text>
      <Text className="font-inter-medium text-lg text-gray-700 mb-2">
        Subtítulo
      </Text>
      <Text className="font-inter text-base text-gray-600">
        Texto del cuerpo con Inter Regular para mejor legibilidad
      </Text>
    </View>
  );
};

// Clases disponibles para usar:
/*
INTER:
- font-inter (Regular)
- font-inter-medium (Medium) 
- font-inter-semibold (Semibold)
- font-inter-bold (Bold)

POPPINS:
- font-poppins (Regular)
- font-poppins-medium (Medium)
- font-poppins-semibold (Semibold) 
- font-poppins-bold (Bold)
*/

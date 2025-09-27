import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Botão Voltar */}
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#007AFF" />
        <Text style={styles.backText}>Voltar</Text>
      </Pressable>

      <Text style={styles.title}>ℹ️ Sobre este App</Text>
      <Text style={styles.text}>
        Este é um projeto de exemplo com navegação por abas usando Expo Router.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  backButton: {
    position: "absolute",
    top: 50,
    left: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    marginLeft: 5,
    fontSize: 16,
    color: "#007AFF",
  },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  text: { fontSize: 16, textAlign: "center" },
});

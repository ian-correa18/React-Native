import { StyleSheet, Text, View } from "react-native";

export default function AdvancedScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>⚙️ Opções Avançadas</Text>
<Text style={styles.text}>
        Aqui você poderá configurar preferências adicionais do aplicativo.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  text: { fontSize: 16, textAlign: "center" },
});

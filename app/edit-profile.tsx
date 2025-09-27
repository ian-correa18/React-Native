import { StyleSheet, Text, View } from "react-native";

export default function EditProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>✏️ Editar Perfil</Text>
<Text style={styles.text}>
        Aqui futuramente você poderá alterar suas informações de usuário.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 15 },
  text: { fontSize: 16, textAlign: "center" },
});

import { View, Text, StyleSheet, Pressable } from "react-native";

export default function ProfileScreen() {
  const handleLogout = async () => {
    console.log("logout clicked");
  };
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Profile Screen</Text>
      <Pressable style={styles.button} onPress={handleLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#2eeeaeff",
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 12,
    marginTop: 24,
  },
  buttonText: {
    color: "#020617",
    fontSize: 20,
    fontWeight: "bold",
  },
});

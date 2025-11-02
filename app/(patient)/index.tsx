import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { LinearGradient } from "expo-linear-gradient"; // For gradient background
import { SafeAreaView } from "react-native-safe-area-context";

export default function PatientDashboard() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={["#1976D2", "#FFC107"]} style={styles.container}>
        <View style={styles.innerContainer}>
          <Text style={styles.title}>Patient Dashboard</Text>

          <View style={styles.cardContainer}>
            <Link href="/(patient)/edit-profile" asChild>
              <TouchableOpacity style={styles.card}>
                <Text style={styles.cardText}>My Profile</Text>
              </TouchableOpacity>
            </Link>

            <Link href="/(patient)/phr" asChild>
              <TouchableOpacity style={styles.card}>
                <Text style={styles.cardText}>View PHR</Text>
              </TouchableOpacity>
            </Link>

            <Link href="/(patient)/phr?history=true" asChild>
              <TouchableOpacity style={styles.card}>
                <Text style={styles.cardText}>PHR History</Text>
              </TouchableOpacity>
            </Link>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#FFF", // White text for contrast
    textAlign: "center",
  },
  cardContainer: {
    marginTop: 20,
    width: "100%",
    alignItems: "center",
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    width: "90%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  cardText: {
    fontSize: 18,
    color: "#1976D2", // Primary blue for consistency
    fontWeight: "600",
    textAlign: "center",
  },
});

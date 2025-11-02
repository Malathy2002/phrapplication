import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Link, router } from "expo-router";
import * as LocalAuthentication from "expo-local-authentication";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DoctorDashboard() {
  const [aadharNumber, setAadharNumber] = useState("");

  const handlePatientLookup = async () => {
    if (!aadharNumber) {
      Alert.alert("Error", "Please enter Aadhar number");
      return;
    }

    try {
      const hasHardware = await LocalAuthentication.hasHardwareAsync();
      const isEnrolled = await LocalAuthentication.isEnrolledAsync();

      if (hasHardware && isEnrolled) {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: "Authenticate with patient biometric",
        });

        if (result.success) {
          router.push({
            pathname: "/(doctor)/patient-records",
            params: { aadharNumber: aadharNumber },
          });
        } else {
          Alert.alert(
            "Authentication Failed",
            "Biometric authentication failed"
          );
        }
      } else {
        Alert.alert("Error", "Biometric authentication not available");
      }
    } catch (error:any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={{flex:1}}>
      <LinearGradient colors={["#FFA500", "#008000"]} style={styles.container}>
        <Text style={styles.title}>Doctor Dashboard</Text>

        <View style={styles.searchContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter Patient Aadhar Number"
            placeholderTextColor="#B0BEC5"
            value={aadharNumber}
            onChangeText={setAadharNumber}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={styles.searchButton}
            onPress={handlePatientLookup}
          >
            <Text style={styles.searchButtonText}>Search Patient</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.cardContainer}>
          <Link href="/(doctor)/prrofile" asChild>
            <TouchableOpacity style={styles.card}>
              <Text style={styles.cardText}>My Profile</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#FFFFFF",
    textAlign: "center",
  },
  searchContainer: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#007bff",
    color: "#333",
  },
  searchButton: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  cardContainer: {
    marginTop: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#007bff",
  },
  cardText: {
    fontSize: 18,
    color: "#007bff",
    fontWeight: "600",
    textAlign: "center",
  },
});

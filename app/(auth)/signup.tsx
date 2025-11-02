import { useState, useEffect } from "react";
import { View, StyleSheet, Alert, ScrollView } from "react-native";
import { Link, useLocalSearchParams, router } from "expo-router";
import {
  TextInput,
  Button,
  Checkbox,
  Text,
  Card,
  Avatar,
} from "react-native-paper";
import { registerUser } from "../../services/auth";
import * as LocalAuthentication from "expo-local-authentication";
import { LinearGradient } from "expo-linear-gradient";

export default function SignupScreen() {
  const { userType = "patient" } = useLocalSearchParams();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    phoneNumber: "",
    ...(userType === "patient"
      ? { aadharNumber: "", address: "" }
      : { degree: "", specialization: "" }),
  });
  const [loading, setLoading] = useState(false);
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  useEffect(() => {
    const checkBiometrics = async () => {
      const compatible = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      setBiometricAvailable(compatible && enrolled);
    };
    checkBiometrics();
  }, []);

  const handleChange = (field: any, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    if (
      !formData.email ||
      !formData.password ||
      !formData.fullName ||
      !formData.phoneNumber
    ) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }
    try {
      setLoading(true);
      const { userType: registeredUserType } = await registerUser(
        formData.email,
        formData.password,
        userType,
        formData
      );
      router.replace(`/(${registeredUserType})/`);
    } catch (error: any) {
      Alert.alert("Signup Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#FFA500", "#008000"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.innerContainer}>
        <Card style={styles.card}>
          <View style={styles.avatarContainer}>
            <Avatar.Icon size={80} icon="account" style={styles.avatar} />
          </View>
          <Text style={styles.title}>{`${
            userType === "doctor" ? "Doctor" : "Patient"
          } Signup`}</Text>
          <TextInput
            label="Full Name *"
            value={formData.fullName}
            onChangeText={(text) => handleChange("fullName", text)}
            style={styles.input}
            mode="outlined"
            theme={{ roundness: 10 }}
          />
          <TextInput
            label="Email *"
            value={formData.email}
            onChangeText={(text) => handleChange("email", text)}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            mode="outlined"
            theme={{ roundness: 10 }}
          />
          <TextInput
            label="Password *"
            value={formData.password}
            onChangeText={(text) => handleChange("password", text)}
            secureTextEntry
            style={styles.input}
            mode="outlined"
            theme={{ roundness: 10 }}
          />
          <TextInput
            label="Phone Number *"
            value={formData.phoneNumber}
            onChangeText={(text) => handleChange("phoneNumber", text)}
            keyboardType="phone-pad"
            style={styles.input}
            mode="outlined"
            theme={{ roundness: 10 }}
          />
          {userType === "patient" ? (
            <>
              <TextInput
                label="Aadhar Number"
                value={formData.aadharNumber}
                onChangeText={(text) => handleChange("aadharNumber", text)}
                keyboardType="numeric"
                style={styles.input}
                mode="outlined"
                theme={{ roundness: 10 }}
              />
              <TextInput
                label="Address"
                value={formData.address}
                onChangeText={(text) => handleChange("address", text)}
                multiline
                style={styles.input}
                mode="outlined"
                theme={{ roundness: 10 }}
              />
            </>
          ) : (
            <>
              <TextInput
                label="Degree"
                value={formData.degree}
                onChangeText={(text) => handleChange("degree", text)}
                style={styles.input}
                mode="outlined"
                theme={{ roundness: 10 }}
              />
              <TextInput
                label="Specialization"
                value={formData.specialization}
                onChangeText={(text) => handleChange("specialization", text)}
                style={styles.input}
                mode="outlined"
                theme={{ roundness: 10 }}
              />
            </>
          )}
          {biometricAvailable && (
            <View style={styles.checkboxContainer}>
              <Text style={styles.checkboxLabel}>
                Biometric authentication is required
              </Text>
            </View>
          )}
          <Button
            mode="contained"
            onPress={handleSubmit}
            loading={loading}
            disabled={loading}
            style={styles.button}
          >
            Sign Up
          </Button>
          <Link href={`/(auth)/login?userType=${userType}`} asChild>
            <Button mode="outlined" style={styles.linkButton}>
              Already have an account? Login
            </Button>
          </Link>
        </Card>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    padding: 16,
    alignItems: "center",
  },
  card: {
    width: "90%",
    padding: 20,
    borderRadius: 15,
    backgroundColor: "white",
    marginTop: 60,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    backgroundColor: "#007bff",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#333",
  },
  input: {
    width: "100%",
    marginBottom: 16,
    backgroundColor: "white",
  },
  button: {
    marginTop: 8,
    width: "100%",
    backgroundColor: "#007bff",
  },
  linkButton: {
    marginTop: 16,
    borderColor: "#007bff",
    borderWidth: 1,
    width: "100",
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  checkboxLabel: {
    marginLeft: 8,
    flex: 1,
  },
});

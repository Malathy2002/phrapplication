import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import * as LocalAuthentication from "expo-local-authentication";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AuthForm({ onSubmit, isLogin, loading }:any) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [enableBiometric, setEnableBiometric] = useState(false);

  const handleSubmit = () => {
    onSubmit(email, password);
  };

  const handleBiometricToggle = async () => {
    const hasHardware = await LocalAuthentication.hasHardwareAsync();
    const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    if (hasHardware && isEnrolled) {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: "Authenticate to enable biometric login",
      });

      if (result.success) {
        setEnableBiometric(!enableBiometric);
        await AsyncStorage.setItem(
          "enable_biometric",
          (!enableBiometric).toString()
        );
      }
    } else {
      Alert.alert("Error", "Biometric authentication not available");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {!isLogin && (
        <TouchableOpacity
          style={styles.biometricButton}
          onPress={handleBiometricToggle}
        >
          <Text style={styles.biometricText}>
            {enableBiometric ? "✓ Biometric Enabled" : "Enable Biometric Login"}
          </Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    backgroundColor: "#3498db",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  biometricButton: {
    marginBottom: 15,
    alignItems: "center",
  },
  biometricText: {
    color: "#3498db",
    fontWeight: "600",
  },
});

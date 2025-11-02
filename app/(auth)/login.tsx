import { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Link, router } from "expo-router";
import AuthForm from "../../components/AuthForm";
import { loginUser } from "../../services/auth";
import { LinearGradient } from "expo-linear-gradient";

export default function LoginScreen() {
  const [userType, setUserType] = useState("patient");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (email: string, password: string) => {
    try {
      setLoading(true);
      const user = await loginUser(email, password);
      if (user && user.userType) {
        // router.replace(`/(${user.userType})/`);
        router.push('/(auth)/login')
      } else {
        throw new Error("Invalid user type");
      }
    } catch (error: any) {
      Alert.alert(
        "Login Failed",
        error.message.includes("biometric")
          ? "You must authenticate with biometrics to use this app"
          : error.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={["#FFA500", "#008000"]} style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Login</Text>

        <View style={styles.toggleContainer}>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              userType === "patient" && styles.activeToggle,
            ]}
            onPress={() => setUserType("patient")}
          >
            <Text
              style={[
                styles.toggleText,
                userType === "patient" && styles.activeToggleText,
              ]}
            >
              Patient
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.toggleButton,
              userType === "doctor" && styles.activeToggle,
            ]}
            onPress={() => setUserType("doctor")}
          >
            <Text
              style={[
                styles.toggleText,
                userType === "doctor" && styles.activeToggleText,
              ]}
            >
              Doctor
            </Text>
          </TouchableOpacity>
        </View>

        <AuthForm onSubmit={handleLogin} isLogin loading={loading} />

        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <Link href={`/(auth)/signup?userType=${userType}`} asChild>
            <TouchableOpacity>
              <Text style={styles.link}>Sign Up</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#fff",
  },
  toggleContainer: {
    flexDirection: "row",
    marginBottom: 20,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#fff",
  },
  toggleButton: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    backgroundColor: "transparent",
  },
  activeToggle: {
    backgroundColor: "#fff",
  },
  toggleText: {
    color: "#fff",
    fontWeight: "600",
  },
  activeToggleText: {
    color: "#008000",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  footerText: {
    color: "#fff",
  },
  link: {
    color: "#FFD700",
    fontWeight: "600",
  },
});
import { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { Link, router } from "expo-router";
import {
  Button,
  TextInput,
  Card,
  Avatar,
  IconButton,
} from "react-native-paper"; // Added IconButton
import { getAuth, signOut } from "firebase/auth"; // Added signOut
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../services/firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditProfileScreen() {
  const auth = getAuth();
  const user = auth.currentUser;
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    address: "",
    aadharNumber: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (user?.uid) {
        try {
          const docRef = doc(db, "patients", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const profileData = docSnap.data();
            setFormData({
              fullName: profileData.fullName || "",
              phoneNumber: profileData.phoneNumber || "",
              address: profileData.address || "",
              aadharNumber: profileData.aadharNumber || "",
            });
          }
        } catch (error) {
          Alert.alert("Error", "Failed to fetch profile");
        }
      }
    };
    loadProfile();
  }, [user]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      if (user?.uid) {
        await updateDoc(doc(db, "patients", user.uid), formData);
        Alert.alert("Success", "Profile updated successfully");
        router.back();
      }
    } catch (error) {
      Alert.alert("Error", "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.replace("/login");
    } catch (error) {
      Alert.alert("Error", "Failed to logout");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={["#FFA500", "#008000"]} style={styles.container}>
        <ScrollView contentContainerStyle={styles.innerContainer}>
          <Card style={styles.card}>
            <View style={styles.headerContainer}>
              <IconButton
                icon="logout"
                color="#FFFFFF"
                size={28}
                onPress={handleLogout}
                style={styles.logoutButton}
              />
            </View>

            <View style={styles.avatarContainer}>
              <Avatar.Icon size={80} icon="account" style={styles.avatar} />
            </View>
            <Text style={styles.title}>Edit Profile</Text>

            <TextInput
              label="Full Name"
              value={formData.fullName}
              onChangeText={(text) => handleChange("fullName", text)}
              style={styles.input}
              mode="outlined"
              theme={{ roundness: 10 }}
            />
            <TextInput
              label="Phone Number"
              value={formData.phoneNumber}
              onChangeText={(text) => handleChange("phoneNumber", text)}
              keyboardType="phone-pad"
              style={styles.input}
              mode="outlined"
              theme={{ roundness: 10 }}
            />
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

            <Button
              mode="contained"
              onPress={handleSave}
              loading={loading}
              disabled={loading}
              style={styles.button}
            >
              Save Changes
            </Button>
          </Card>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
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
    elevation: 4,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 10, // Matches EditDoctorProfileScreen
  },
  logoutButton: {
    backgroundColor: "#FF4444", // Matches EditDoctorProfileScreen
    borderRadius: 20, // Matches EditDoctorProfileScreen
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 20,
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
    marginBottom: 15,
    backgroundColor: "white",
  },
  button: {
    marginTop: 20,
    paddingVertical: 8,
    width: "100%",
    backgroundColor: "#007bff",
    borderRadius: 10,
  },
});

import { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Alert } from "react-native";
import { router } from "expo-router";
import {
  Button,
  TextInput,
  Card,
  Avatar,
  IconButton,
} from "react-native-paper";
import { getAuth, signOut } from "firebase/auth";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../services/firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function EditDoctorProfileScreen() {
  const auth = getAuth();
  const user = auth.currentUser;

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    degree: "",
    specialization: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      if (user?.uid) {
        try {
          const docRef = doc(db, "doctors", user.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setFormData(docSnap.data());
          }
        } catch (error) {
          Alert.alert("Error", "Failed to fetch profile");
        }
      }
    };
    loadProfile();
  }, [user]);

  const handleChange = (field: any, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      if (user?.uid) {
        await updateDoc(doc(db, "doctors", user.uid), formData);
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
              <Avatar.Icon size={80} icon="doctor" style={styles.avatar} />
            </View>
            <Text style={styles.title}>Edit Doctor Profile</Text>

            <View style={styles.formContainer}>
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
            </View>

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
    marginTop: 40,
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 10,
  },
  logoutButton: {
    backgroundColor: "#FF4444",
    borderRadius: 20,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 15,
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
  formContainer: {
    width: "100%",
    marginBottom: 20,
  },
  input: {
    marginBottom: 15,
    backgroundColor: "white",
  },
  button: {
    paddingVertical: 8,
    width: "100%",
    backgroundColor: "#007bff",
    borderRadius: 10,
  },
});

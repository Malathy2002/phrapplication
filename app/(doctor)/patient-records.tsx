import { useState, useEffect } from "react";
import { View, StyleSheet, Alert, ScrollView, SafeAreaViewBase } from "react-native";
import { Text, ActivityIndicator } from "react-native-paper";
import { doc, getDoc, setDoc, collection, addDoc } from "firebase/firestore";
import { db, auth } from "../../services/firebaseConfig";
import EditPHRForm from "../../components/EditPHRForm";
import * as LocalAuthentication from "expo-local-authentication";
import { router, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PatientRecords() {
  const params = useLocalSearchParams();
  const aadharNumber = params.aadharNumber as string;

  const [phr, setPhr] = useState({
    medicalHistory: "",
    bloodPressure: "",
    heartRate: "",
    bloodSugar: "",
    allergies: "",
    medications: "",
    notes: "",
    updatedBy:"",
  });
  const [loading, setLoading] = useState(true);
  const [authVerified, setAuthVerified] = useState(false);

  useEffect(() => {
    const verifyDoctor = async () => {
      try {
        const result = await LocalAuthentication.authenticateAsync({
          promptMessage: "Doctor verification required",
          disableDeviceFallback: true,
        });

        if (result.success) {
          setAuthVerified(true);
          await fetchPatientData();
        } else {
          Alert.alert(
            "Authentication Failed",
            "Biometric verification required"
          );
          router.back();
        }
      } catch (error) {
        Alert.alert("Error", "Authentication failed");
        router.back();
      }
    };

    verifyDoctor();
  }, []);

  const fetchPatientData = async () => {
    try {
      if (!aadharNumber) {
        throw new Error("Patient Aadhaar number not provided");
      }

      const patientRef = doc(db, "patients", aadharNumber);
      const docSnap = await getDoc(patientRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setPhr({
          medicalHistory: data?.phr?.medicalHistory || "",
          bloodPressure: data?.phr?.bloodPressure || "",
          heartRate: data?.phr?.heartRate || "",
          bloodSugar: data?.phr?.bloodSugar || "",
          allergies: data?.phr?.allergies || "",
          medications: data?.phr?.medications || "",
          notes: data?.phr?.notes || "",
          updatedBy: data?.phr?.updatedBy || "",
        });
      }
    } catch (error) {
      Alert.alert("Error", "Failed to load patient data");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (updatedPhr:any) => {
    try {
      setLoading(true);
      if (!aadharNumber) {
        throw new Error("Patient Aadhaar number not provided");
      }

      const patientRef = doc(db, "patients", aadharNumber);
      const historyRef = collection(db, "phr_history");

      const currentSnap = await getDoc(patientRef);
      const currentPhr = currentSnap.exists() ? currentSnap.data().phr : {};

      await setDoc(
        patientRef,
        {
          aadharNumber,
          phr: updatedPhr,
          lastUpdated: new Date(),
          updatedBy: auth.currentUser?.uid,
        },
        { merge: true }
      );

      if (Object.keys(currentPhr).length > 0) {
        await addDoc(historyRef, {
          patientId: aadharNumber,
          previousPhr: currentPhr,
          updatedPhr,
          updatedAt: new Date(),
          updatedBy: auth.currentUser?.uid,
        });
      }

      Alert.alert("Success", "Patient records updated successfully");
      await fetchPatientData();
    } catch (error) {
      Alert.alert("Error", "Failed to update patient records");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (!authVerified || loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" />
        <Text>Verifying your identity...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{flex:1}}>
    <LinearGradient colors={["#FFA500", "#008000"]} style={styles.container}>
      <ScrollView style={styles.innerContainer}>
        <Text variant="headlineMedium" style={styles.title}>
          Patient Health Records
        </Text>
        <Text style={styles.subtitle}>Patient Aadhaar: {aadharNumber}</Text>

        <EditPHRForm
          initialData={phr}
          onSubmit={handleUpdate}
          loading={loading}
        />
        </ScrollView>
        
      </LinearGradient>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  innerContainer: { flex: 1, padding: 16 },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: {
    marginBottom: 12,
    textAlign: "center",
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  subtitle: {
    marginBottom: 24,
    textAlign: "center",
    color: "#fff",
    fontSize: 16,
  },
});

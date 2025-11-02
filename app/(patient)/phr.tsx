import { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, Alert } from "react-native";
import { router } from "expo-router";
import { getAuth } from "firebase/auth";
import {
  doc,
  collection,
  query,
  where,
  orderBy,
  getDoc,
  onSnapshot,
} from "firebase/firestore";
import { db } from "../../services/firebaseConfig";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PHRScreen() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPhr, setCurrentPhr] = useState(null);
  const [showHistory, setShowHistory] = useState(false);
  const [userAadhar, setUserAadhar] = useState(null);

  const auth = getAuth();
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      Alert.alert("Error", "You must be logged in to view records");
      router.replace("/login");
      return;
    }

    const fetchAadharAndPHR = async () => {
      try {
        const userDocRef = doc(db, "patients", user.uid);
        const userDoc = await getDoc(userDocRef);

        if (userDoc.exists()) {
          const aadharNumber = userDoc.data().aadharNumber;
          if (!aadharNumber) {
            Alert.alert("Error", "Aadhaar number not found for the user");
            setLoading(false);
            return;
          }
          setUserAadhar(aadharNumber);
          fetchPHR(aadharNumber);
        } else {
          Alert.alert("Error", "User record not found in database");
          setLoading(false);
        }
      } catch (error:any) {
        Alert.alert("Error", "Failed to fetch Aadhaar: " + error.message);
        setLoading(false);
      }
    };

    fetchAadharAndPHR();
  }, [showHistory, user]);

  const fetchPHR = (aadhar:any) => {
    setLoading(true);
    const phrRef = doc(db, "patients", aadhar);

    const unsubscribeCurrent = onSnapshot(
      phrRef,
      (doc) => {
        setCurrentPhr(doc.exists() ? doc.data().phr : {});
        setLoading(false);
      },
      (error) => {
        Alert.alert("Error", "Failed to fetch current PHR: " + error.message);
        setLoading(false);
      }
    );

    let unsubscribeHistory = () => {};
    if (showHistory) {
      const historyQuery = query(
        collection(db, "phr_history"),
        where("patientId", "==", aadhar),
        orderBy("updatedAt", "desc")
      );
      unsubscribeHistory = onSnapshot(
        historyQuery,
        (snapshot) => {
          setRecords(
            snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
          );
          setLoading(false);
        },
        (error) => {
          Alert.alert("Error", "Failed to fetch history: " + error.message);
          setLoading(false);
        }
      );
    }

    return () => {
      unsubscribeCurrent();
      unsubscribeHistory();
    };
  };

  const displayRecords = showHistory ? records : currentPhr ? [currentPhr] : [];

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <LinearGradient colors={["#1976D2", "#FFC107"]} style={styles.container}>
      <Text style={styles.title}>
        {showHistory ? "PHR Update History" : "Patient Health Records"}
      </Text>
      <Text style={styles.subtitle}>Aadhaar: {userAadhar || "Loading..."}</Text>
     
      {loading ? (
        <Text>Loading...</Text>
      ) : displayRecords.length === 0 ? (
        <Text>No records found</Text>
      ) : (
        <FlatList
          data={displayRecords}
          keyExtractor={(item) => item.id || "current"}
          renderItem={({ item }) => (
            <View style={styles.recordContainer}>
              {showHistory && (
                <Text style={styles.dateText}>
                  Updated on:{" "}
                  {item.updatedAt?.toDate?.().toLocaleString() ||
                    "Unknown date"}
                </Text>
              )}
              <Text style={styles.recordTitle}>Medical History:</Text>
              <Text style={styles.recordText}>
                {item.medicalHistory || "Not specified"}
              </Text>

              <Text style={styles.recordTitle}>Blood Pressure:</Text>
              <Text style={styles.recordText}>
                {item.bloodPressure || "Not specified"}
              </Text>

              <Text style={styles.recordTitle}>Heart Rate:</Text>
              <Text style={styles.recordText}>
                {item.heartRate || "Not specified"}
              </Text>

              <Text style={styles.recordTitle}>Blood Sugar:</Text>
              <Text style={styles.recordText}>
                {item.bloodSugar || "Not specified"}
              </Text>

              <Text style={styles.recordTitle}>Allergies:</Text>
              <Text style={styles.recordText}>
                {item.allergies || "None reported"}
              </Text>

              <Text style={styles.recordTitle}>Medications:</Text>
              <Text style={styles.recordText}>
                {item.medications || "None reported"}
              </Text>

              <Text style={styles.recordTitle}>Notes:</Text>
              <Text style={styles.recordText}>
                {item.notes || "No additional notes"}
              </Text>
              <Text style={styles.recordTitle}>Updated By:</Text>
              <Text style={styles.recordText}>
                {item.updatedBy || "Not specified"}
              </Text>
            </View>
          )}
        />
      )}
      </LinearGradient>
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#ffffff",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 10,
    textAlign: "center",
  },
  toggleText: {
    fontSize: 16,
    color: "#FFC107",
    marginBottom: 20,
    textDecorationLine: "underline",
    textAlign: "center",
  },
  recordContainer: {
    backgroundColor: "white",

    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  dateText: { fontSize: 12, color: "#7f8c8d", marginBottom: 10 },
  recordTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
    color: "#1976D2",
  },
  recordText: { fontSize: 14, color: "#34495e", marginTop: 5 },
});

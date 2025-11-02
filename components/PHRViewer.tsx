// app/_components/PHRViewer.tsx
import { View, Text, StyleSheet } from "react-native";
import { Card } from "react-native-paper";

interface PHRViewerProps {
  phrData: any;
}

export default function PHRViewer({ phrData }: PHRViewerProps) {
  return (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vitals</Text>
          <View style={styles.row}>
            <Text>Blood Pressure:</Text>
            <Text>{phrData.bloodPressure || "Not recorded"}</Text>
          </View>
          <View style={styles.row}>
            <Text>Heart Rate:</Text>
            <Text>{phrData.heartRate || "Not recorded"}</Text>
          </View>
          <View style={styles.row}>
            <Text>Blood Sugar:</Text>
            <Text>{phrData.bloodSugar || "Not recorded"}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Medications</Text>
          <Text>{phrData.medications || "No medications recorded"}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Allergies</Text>
          <Text>{phrData.allergies || "No allergies recorded"}</Text>
        </View>

        {phrData.notes && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Doctor's Notes</Text>
            <Text>{phrData.notes}</Text>
          </View>
        )}

        {phrData.lastUpdated && (
          <Text style={styles.lastUpdated}>
            Last updated: {new Date(phrData.lastUpdated).toLocaleString()}
          </Text>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  section: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  sectionTitle: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  lastUpdated: {
    marginTop: 8,
    fontSize: 12,
    color: "#777",
    textAlign: "right",
  },
});

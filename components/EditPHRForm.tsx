import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { TextInput, Button } from "react-native-paper";

export default function EditPHRForm({
  initialData,
  onSubmit,
  loading,
}: {
  initialData: any;
  onSubmit: (data: any) => void;
  loading: boolean;
}) {
  const [phr, setPhr] = useState(initialData);

  const handleChange = (field: string, value: string) => {
    setPhr({ ...phr, [field]: value });
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Medical History"
        value={phr.medicalHistory}
        onChangeText={(text) => handleChange("medicalHistory", text)}
        multiline
        style={styles.input}
      />

      <TextInput
        label="Blood Pressure"
        value={phr.bloodPressure}
        onChangeText={(text) => handleChange("bloodPressure", text)}
        style={styles.input}
      />

      <TextInput
        label="heartRate"
        value={phr.heartRate}
        onChangeText={(text) => handleChange("heartRate", text)}
        style={styles.input}
      />

      <TextInput
        label="Blood Sugar"
        value={phr.bloodSugar}
        onChangeText={(text) => handleChange("bloodSugar", text)}
        style={styles.input}
      />

      <TextInput
        label="Allergies"
        value={phr.allergies}
        onChangeText={(text) => handleChange("allergies", text)}
        style={styles.input}
      />
      <TextInput
        label="Medications"
        value={phr.medications}
        onChangeText={(text) => handleChange("medications", text)}
        style={styles.input}
      />

      <TextInput
        label="Notes"
        value={phr.notes}
        onChangeText={(text) => handleChange("notes", text)}
        multiline
        style={styles.input}
      />

      <TextInput
        label="Updated By"
        value={phr.updatedBy}
        onChangeText={(text) => handleChange("updatedBy", text)}
        
        style={styles.input}
      />

      <Button
        mode="contained"
        onPress={() => onSubmit(phr)}
        loading={loading}
        disabled={loading}
      >
        Update Records
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  input: { marginBottom: 12, backgroundColor: "white" },
  button: { marginTop: 16 },
});

// app/_components/PHREditor.tsx
import { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Button, TextInput } from "react-native-paper";

interface PHREditorProps {
  phrData: any;
  onSave: (data: any) => void;
  loading: boolean;
}

export default function PHREditor({
  phrData,
  onSave,
  loading,
}: PHREditorProps) {
  const [formData, setFormData] = useState(phrData || {});

  const handleChange = (field: string, value: string) => {
    setFormData((prev:any) => ({ ...prev, [field]: value }));
  };

  return (
    <View>
      <TextInput
        label="Blood Pressure"
        value={formData.bloodPressure || ""}
        onChangeText={(text) => handleChange("bloodPressure", text)}
        style={styles.input}
      />

      <TextInput
        label="Heart Rate"
        value={formData.heartRate || ""}
        onChangeText={(text) => handleChange("heartRate", text)}
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput
        label="Blood Sugar"
        value={formData.bloodSugar || ""}
        onChangeText={(text) => handleChange("bloodSugar", text)}
        keyboardType="numeric"
        style={styles.input}
      />

      <TextInput
        label="Medications"
        value={formData.medications || ""}
        onChangeText={(text) => handleChange("medications", text)}
        multiline
        style={styles.input}
      />

      <TextInput
        label="Allergies"
        value={formData.allergies || ""}
        onChangeText={(text) => handleChange("allergies", text)}
        multiline
        style={styles.input}
      />

      <TextInput
        label="Notes"
        value={formData.notes || ""}
        onChangeText={(text) => handleChange("notes", text)}
        multiline
        style={[styles.input, { height: 100 }]}
      />

      <Button
        mode="contained"
        onPress={() => onSave(formData)}
        loading={loading}
        disabled={loading}
        style={styles.button}
      >
        Save Changes
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    marginBottom: 16,
    backgroundColor: "white",
  },
  button: {
    marginTop: 16,
  },
});

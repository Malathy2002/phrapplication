import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function ProfileForm({
  initialValues,
  onSubmit,
  loading,
  userType,
}:any) {
  const [formData, setFormData] = useState(initialValues);

  const handleSubmit = () => {
    onSubmit(formData);
  };

  const handleChange = (field:any, value:any) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  return (
    <View style={styles.container}>
      {userType === "patient" && (
        <View>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={formData.fullName}
            onChangeText={(text) => handleChange("fullName", text)}
          />

          <Text style={styles.label}>Aadhar Number</Text>
          <TextInput
            style={styles.input}
            value={formData.aadharNumber}
            onChangeText={(text) => handleChange("aadharNumber", text)}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            value={formData.email}
            onChangeText={(text) => handleChange("email", text)}
            keyboardType="email-address"
          />

          <Text style={styles.label}>Address</Text>
          <TextInput
            style={styles.input}
            value={formData.address}
            onChangeText={(text) => handleChange("address", text)}
            multiline
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={formData.phoneNumber}
            onChangeText={(text) => handleChange("phoneNumber", text)}
            keyboardType="phone-pad"
          />
        </View>
      )}

      {userType === "doctor" && (
        <View>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            value={formData.fullName}
            onChangeText={(text) => handleChange("fullName", text)}
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={formData.phoneNumber}
            onChangeText={(text) => handleChange("phoneNumber", text)}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Degree</Text>
          <TextInput
            style={styles.input}
            value={formData.degree}
            onChangeText={(text) => handleChange("degree", text)}
          />

          <Text style={styles.label}>Specialization</Text>
          <TextInput
            style={styles.input}
            value={formData.specialization}
            onChangeText={(text) => handleChange("specialization", text)}
          />
        </View>
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Saving..." : "Save Profile"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  label: {
    fontSize: 14,
    color: "#7f8c8d",
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
    fontSize: 14,
  },
  button: {
    backgroundColor: "#3498db",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});

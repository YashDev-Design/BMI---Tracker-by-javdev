import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function CalculateScreen() {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [feedback, setFeedback] = useState("");

  const calculateBMI = () => {
    if (!weight || !height) {
      Alert.alert("Error", "Please enter both weight and height.");
      return;
    }
    const h = parseFloat(height) / 100; // cm → m
    const w = parseFloat(weight);
    const bmiVal = (w / (h * h)).toFixed(1);
    setBmi(bmiVal);
    setFeedback(getFeedback(bmiVal));
  };

  const getFeedback = (bmiVal) => {
    if (bmiVal < 18.5) return "Underweight";
    if (bmiVal < 24.9) return "Normal weight";
    if (bmiVal < 29.9) return "Overweight";
    return "Obese";
  };

  const saveBMI = async () => {
    if (!bmi) {
      Alert.alert("Error", "Calculate BMI first!");
      return;
    }
    const today = new Date().toLocaleDateString();
    const newEntry = { date: today, bmi, status: feedback };

    try {
      const historyData = await AsyncStorage.getItem("bmiHistory");
      const history = historyData ? JSON.parse(historyData) : [];
      const updated = [...history, newEntry];
      await AsyncStorage.setItem("bmiHistory", JSON.stringify(updated));
      Alert.alert("Saved!", "BMI entry saved successfully.");
      setWeight("");
      setHeight("");
      setBmi(null);
      setFeedback("");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BMI Calculator</Text>

      <TextInput
        placeholder="Weight (kg)"
        keyboardType="numeric"
        style={styles.input}
        value={weight}
        onChangeText={setWeight}
      />
      <TextInput
        placeholder="Height (cm)"
        keyboardType="numeric"
        style={styles.input}
        value={height}
        onChangeText={setHeight}
      />

      <Pressable style={styles.button} onPress={calculateBMI}>
        <Text style={styles.buttonText}>Calculate</Text>
      </Pressable>

      {bmi && (
        <Text style={styles.result}>
          BMI: {bmi} ({feedback})
        </Text>
      )}

      <Pressable
        style={[styles.button, { backgroundColor: "#34C759" }]}
        onPress={saveBMI}
      >
        <Text style={styles.buttonText}>Save My Entry</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: "600", marginBottom: 20 },
  input: {
    width: "80%",
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 18,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    width: "80%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "600" },
  result: { marginTop: 20, fontSize: 22, fontWeight: "500" },
});

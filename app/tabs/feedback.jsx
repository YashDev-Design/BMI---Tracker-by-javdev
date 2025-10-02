import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function FeedbackScreen() {
  const [latest, setLatest] = useState(null);

  const loadLatest = async () => {
    const data = await AsyncStorage.getItem("bmiHistory");
    if (data) {
      const history = JSON.parse(data);
      setLatest(history[history.length - 1]);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadLatest();
    }, [])
  );

  const getAdvice = (status) => {
    switch (status) {
      case "Underweight":
        return "⚠️ Increase calorie intake with healthy foods.";
      case "Normal weight":
        return "✅ Great job! Maintain balanced diet & exercise.";
      case "Overweight":
        return "💡 Exercise regularly and reduce processed foods.";
      case "Obese":
        return "🚨 Seek medical guidance for a structured plan.";
      default:
        return "Track your BMI regularly.";
    }
  };

  if (!latest) return <Text>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detailed Feedback</Text>
      <View style={[styles.card, { backgroundColor: getColor(latest.status) }]}>
        <Text style={styles.bmi}>BMI: {latest.bmi}</Text>
        <Text style={styles.status}>{latest.status}</Text>
        <Text style={styles.advice}>{getAdvice(latest.status)}</Text>
      </View>
    </View>
  );
}

const getColor = (status) => {
  switch (status) {
    case "Underweight":
      return "#007AFF22";
    case "Normal weight":
      return "#34C75922";
    case "Overweight":
      return "#FF950022";
    case "Obese":
      return "#FF3B3022";
    default:
      return "#ccc";
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: "700", marginBottom: 20 },
  card: { padding: 20, borderRadius: 20, alignItems: "center", width: "90%" },
  bmi: { fontSize: 26, fontWeight: "600" },
  status: { fontSize: 22, marginTop: 10 },
  advice: { fontSize: 18, marginTop: 15, textAlign: "center" },
});

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { Dimensions, FlatList, StyleSheet, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function HistoryScreen() {
  const [history, setHistory] = useState([]);

  const loadHistory = async () => {
    const data = await AsyncStorage.getItem("bmiHistory");
    if (data) {
      setHistory(JSON.parse(data));
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BMI History</Text>

      {history.length > 0 && (
        <LineChart
          data={{
            labels: history.map((h) => h.date),
            datasets: [{ data: history.map((h) => parseFloat(h.bmi)) }],
          }}
          width={Dimensions.get("window").width - 40}
          height={220}
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
            labelColor: () => "#333",
          }}
          style={{ marginVertical: 8, borderRadius: 16 }}
        />
      )}

      <FlatList
        data={history}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <Text style={styles.entry}>
            {item.date} → {item.bmi} ({item.status})
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: {
    fontSize: 26,
    fontWeight: "600",
    marginBottom: 20,
    textAlign: "center",
  },
  entry: { fontSize: 18, marginVertical: 5 },
});

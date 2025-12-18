import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function TipsScreen() {
  const tips = [
    "1️⃣ Kurangi konsumsi gula dan minuman manis.",
    "2️⃣ Rutin berolahraga minimal 30 menit sehari.",
    "3️⃣ Konsumsi makanan tinggi serat dan rendah karbohidrat sederhana.",
    "4️⃣ Hindari stres berlebihan dan jaga pola tidur.",
    "5️⃣ Cek kadar gula darah secara berkala.",
  ];

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.title}>Tips Menjaga Kesehatan dari Diabetes</Text>
      <View style={s.box}>
        {tips.map((tip, i) => (
          <Text key={i} style={s.tipText}>{tip}</Text>
        ))}
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: "#f8fbff", padding: 20 },
  title: { fontSize: 22, fontWeight: "700", color: "#007bff", textAlign: "center", marginBottom: 15 },
  box: { backgroundColor: "#fff", borderRadius: 15, padding: 20, elevation: 3 },
  tipText: { color: "#333", marginBottom: 10, fontSize: 15 },
});

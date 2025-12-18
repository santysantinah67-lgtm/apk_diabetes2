import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function AboutScreen() {
  return (
    <View style={s.container}>
      <Text style={s.title}>Tentang Aplikasi</Text>
      <Text style={s.text}>
        Aplikasi ini membantu mendeteksi kemungkinan awal penyakit diabetes menggunakan metode
        Certainty Factor. Data pasien tidak disimpan ke server, hanya digunakan untuk analisis lokal.
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20 },
  title: { fontSize: 20, fontWeight: "700", color: "#007bff", marginBottom: 10, textAlign: "center" },
  text: { fontSize: 15, color: "#333", textAlign: "justify" },
});

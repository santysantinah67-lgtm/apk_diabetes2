import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function ProfilScreen() {
  return (
    <ScrollView contentContainerStyle={s.container}>
      <Image
        source={{ uri: "https://cdn-icons-png.flaticon.com/512/847/847969.png" }}
        style={s.avatar}
      />
      <Text style={s.name}>Aplikasi Deteksi Diabetes</Text>
      <Text style={s.role}>Sistem Pakar Certainty Factor</Text>

      <View style={s.infoBox}>
        <Text style={s.label}>Dibuat oleh:</Text>
        <Text style={s.text}>Santinah 💕</Text>

        <Text style={s.label}>Universitas:</Text>
        <Text style={s.text}>Universitas Faletehan</Text>

        <Text style={s.label}>Tahun:</Text>
        <Text style={s.text}>2025</Text>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flexGrow: 1, alignItems: "center", padding: 20, backgroundColor: "#f8fbff" },
  avatar: { width: 120, height: 120, borderRadius: 60, marginTop: 20 },
  name: { fontSize: 22, fontWeight: "700", color: "#007bff", marginTop: 10 },
  role: { color: "#555", marginBottom: 20 },
  infoBox: {
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 15,
    padding: 20,
    elevation: 3,
  },
  label: { fontWeight: "700", color: "#007bff", marginTop: 10 },
  text: { fontSize: 15, color: "#333" },
});

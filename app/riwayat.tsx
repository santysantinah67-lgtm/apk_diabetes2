import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface DiagnosaItem {
  nama: string;
  usia: string;
  gender: string;
  hasil: number;
  tanggal: string;
}

export default function RiwayatScreen() {
  const [riwayat, setRiwayat] = useState<DiagnosaItem[]>([]);

  useEffect(() => {
    ambilRiwayat();
  }, []);

  const ambilRiwayat = async () => {
    const data = await AsyncStorage.getItem("riwayatDiagnosa");
    if (data) setRiwayat(JSON.parse(data));
  };

  const hapusRiwayat = async () => {
    Alert.alert("Hapus Semua Riwayat", "Yakin mau hapus semua data?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem("riwayatDiagnosa");
          setRiwayat([]);
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.title}>Riwayat Diagnosa</Text>
      <Text style={s.desc}>Lihat hasil diagnosa yang pernah kamu lakukan 💙</Text>

      {riwayat.length === 0 ? (
        <Text style={s.empty}>Belum ada riwayat diagnosa 😇</Text>
      ) : (
        riwayat
          .slice()
          .reverse()
          .map((item, index) => (
            <View key={index} style={s.card}>
              <Text style={s.cardTitle}>{item.nama}</Text>
              <Text style={s.cardText}>Usia: {item.usia} tahun ({item.gender})</Text>
              <Text style={s.cardText}>Hasil Diagnosa: {item.hasil}%</Text>
              <Text style={s.cardDate}>{item.tanggal}</Text>
            </View>
          ))
      )}

      {riwayat.length > 0 && (
        <TouchableOpacity onPress={hapusRiwayat} style={s.clearBtn}>
          <Text style={s.clearText}>🗑️ Hapus Semua Riwayat</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#f8fbff" },
  title: { fontSize: 22, fontWeight: "700", color: "#007bff", textAlign: "center", marginBottom: 8 },
  desc: { color: "#555", textAlign: "center", marginBottom: 20 },
  empty: { textAlign: "center", color: "#888", fontStyle: "italic" },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  cardTitle: { fontWeight: "700", color: "#007bff", fontSize: 16 },
  cardText: { color: "#333", marginTop: 3 },
  cardDate: { fontSize: 12, color: "#999", marginTop: 5, textAlign: "right" },
  clearBtn: { backgroundColor: "#dc3545", borderRadius: 10, padding: 12, marginTop: 15 },
  clearText: { color: "#fff", textAlign: "center", fontWeight: "700" },
});

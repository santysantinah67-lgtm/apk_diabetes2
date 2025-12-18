import { Entypo, FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const [nama, setNama] = useState("");
  const [usia, setUsia] = useState("");
  const [gender, setGender] = useState("Laki-laki");

  const submit = () => {
    if (!nama || !usia) return Alert.alert("⚠️ Lengkapi Data", "Isi nama dan usia dulu ya!");
    if (isNaN(Number(usia)) || Number(usia) <= 0)
      return Alert.alert("⚠️ Usia tidak valid", "Usia harus angka positif");
    router.push({ pathname: "/diabetes", params: { nama, usia, gender } });
  };

  return (
    <LinearGradient colors={["#f0f6ff", "#eaf3ff", "#dcefff"]} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={s.container}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/2966/2966482.png" }}
          style={s.logo}
        />
        <Text style={s.title}>Aplikasi Kesehatan Diabetes</Text>
        <Text style={s.desc}>
          Deteksi dini risiko diabetes menggunakan metode Certainty Factor 💙
        </Text>

        {/* Grid Navigasi */}
        <View style={s.grid}>
          <TouchableOpacity style={s.card} onPress={() => router.push("/diabetes")}>
            <LinearGradient colors={["#e0f0ff", "#cce5ff"]} style={s.cardGradient}>
              <MaterialIcons name="monitor-heart" size={30} color="#007bff" />
              <Text style={s.cardText}>Diagnosa</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={s.card} onPress={() => router.push("/riwayat")}>
            <LinearGradient colors={["#e7f6ff", "#d8edff"]} style={s.cardGradient}>
              <FontAwesome5 name="history" size={26} color="#007bff" />
              <Text style={s.cardText}>Riwayat</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={s.card} onPress={() => router.push("/tips")}>
            <LinearGradient colors={["#eaf8f0", "#daf3e2"]} style={s.cardGradient}>
              <MaterialIcons name="health-and-safety" size={28} color="#2eb872" />
              <Text style={[s.cardText, { color: "#2eb872" }]}>Tips</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={s.card} onPress={() => router.push("/profil")}>
            <LinearGradient colors={["#f5e8ff", "#eddcff"]} style={s.cardGradient}>
              <Entypo name="user" size={28} color="#8e44ad" />
              <Text style={[s.cardText, { color: "#8e44ad" }]}>Profil</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Form Diagnosa Cepat */}
        <View style={s.formBox}>
          <Text style={s.subtitle}>Diagnosa Cepat</Text>
          <TextInput placeholder="Nama lengkap" value={nama} onChangeText={setNama} style={s.input} />
          <TextInput
            placeholder="Usia (tahun)"
            value={usia}
            onChangeText={setUsia}
            keyboardType="numeric"
            style={s.input}
          />

          <View style={s.row}>
            {["Laki-laki", "Perempuan"].map((g) => (
              <TouchableOpacity
                key={g}
                onPress={() => setGender(g)}
                style={[s.gender, gender === g && s.active]}
              >
                <Text style={gender === g ? s.activeText : s.text}>{g}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity onPress={submit} style={s.btn}>
            <LinearGradient colors={["#007bff", "#4da6ff"]} style={s.btnGradient}>
              <Text style={s.btnText}>Mulai Diagnosa</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const s = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
  },
  logo: { width: 100, height: 100, marginVertical: 10 },
  title: { fontSize: 24, fontWeight: "700", color: "#007bff", marginTop: 5 },
  desc: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
  },
  card: {
    width: "47%",
    borderRadius: 16,
    marginBottom: 15,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardGradient: {
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  cardText: { marginTop: 8, fontWeight: "700", color: "#007bff", fontSize: 14 },
  formBox: {
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 18,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    marginTop: 10,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#007bff",
    marginBottom: 15,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    padding: 12,
    width: "100%",
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
  },
  row: { flexDirection: "row", justifyContent: "space-around", marginBottom: 15, width: "100%" },
  gender: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    width: "45%",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  active: { backgroundColor: "#007bff", borderColor: "#007bff" },
  text: { color: "#333" },
  activeText: { color: "#fff", fontWeight: "700" },
  btn: { borderRadius: 10, width: "100%", marginTop: 10 },
  btnGradient: {
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  btnText: { color: "#fff", fontWeight: "700", textAlign: "center" },
});

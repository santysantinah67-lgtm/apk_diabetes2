import AsyncStorage from "@react-native-async-storage/async-storage";
import { useLocalSearchParams } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Alert,
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";

/**
 * Aplikasi Diagnosa Diabetes (Final Version)
 * - Realistis (CF Hybrid)
 * - Progress Circle animasi
 * - Breakdown per gejala
 * - Simpan hasil ke riwayat
 */

export default function DiabetesScreen() {
  const { nama = "Pengguna", usia = "-", gender = "-" } = useLocalSearchParams();
  const [selected, setSelected] = useState<any[]>([]);
  const [result, setResult] = useState<number | null>(null);
  const [breakdown, setBreakdown] = useState<{ label: string; cf: number }[]>([]);
  const [progressAnim] = useState(new Animated.Value(0));

  const gejalaList = useMemo(
    () => [
      { id: "G01", nama: "Sering haus berlebihan", cfPakar: 0.45 },
      { id: "G02", nama: "Sering buang air kecil", cfPakar: 0.4 },
      { id: "G03", nama: "Berat badan menurun drastis", cfPakar: 0.65 },
      { id: "G04", nama: "Cepat merasa lelah", cfPakar: 0.35 },
      { id: "G05", nama: "Luka sulit sembuh", cfPakar: 0.75 },
      { id: "G06", nama: "Pandangan kabur", cfPakar: 0.55 },
      { id: "G07", nama: "Kesemutan di tangan atau kaki", cfPakar: 0.6 },
    ],
    []
  );

  const tingkatKeyakinan = useMemo(
    () => [
      { label: "Rendah", value: 0.2 },
      { label: "Sedang", value: 0.5 },
      { label: "Tinggi", value: 0.8 },
    ],
    []
  );

  const toggleSelect = (id: string, cfUser: number) => {
    setSelected((prev) => {
      const exist = prev.find((x: any) => x.id === id);
      if (exist) {
        return prev.map((x: any) => (x.id === id ? { ...x, cfUser } : x));
      } else {
        return [...prev, { id, cfUser }];
      }
    });
  };

  const hitungCF = async () => {
    if (selected.length === 0) {
      Alert.alert("⚠️ Belum ada gejala", "Pilih minimal satu gejala dulu ya 💕");
      return;
    }

    const cfPerGejala = selected
      .map((sel: any) => {
        const g = gejalaList.find((x) => x.id === sel.id);
        if (!g) return null;
        const cf = Number((g.cfPakar * sel.cfUser).toFixed(4));
        return { id: g.id, label: g.nama, cf };
      })
      .filter(Boolean) as { id: string; label: string; cf: number }[];

    const sum = cfPerGejala.reduce((a, b) => a + b.cf, 0);
    const avg = sum / cfPerGejala.length;
    const max = Math.max(...cfPerGejala.map((x) => x.cf));

    let cfCombine = 0;
    const CONSERVATIVE_AVG_THRESHOLD = 0.35;
    const STRONG_SINGLE_THRESHOLD = 0.5;

    if (avg < CONSERVATIVE_AVG_THRESHOLD && max < STRONG_SINGLE_THRESHOLD) {
      cfCombine = avg;
    } else {
      cfCombine = cfPerGejala[0].cf;
      for (let i = 1; i < cfPerGejala.length; i++) {
        cfCombine = cfCombine + cfPerGejala[i].cf * (1 - cfCombine);
      }
    }

    const persen = Math.round(cfCombine * 100);
    setResult(persen);
    setBreakdown(cfPerGejala.map((x) => ({ label: x.label, cf: Math.round(x.cf * 100) })));

    try {
      const tanggal = new Date().toLocaleString();
      const dataBaru = { nama, usia, gender, hasil: persen, tanggal };
      const existing = await AsyncStorage.getItem("riwayatDiagnosa");
      const riwayat = existing ? JSON.parse(existing) : [];
      riwayat.push(dataBaru);
      await AsyncStorage.setItem("riwayatDiagnosa", JSON.stringify(riwayat));
    } catch (e) {
      console.warn("Gagal simpan riwayat:", e);
    }

    Animated.timing(progressAnim, {
      toValue: persen,
      duration: 1200,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    Alert.alert("✅ Diagnosa Selesai", "Hasil kamu tersimpan di Riwayat 💾");
  };

  const getSelectedCf = (id: string) => selected.find((x) => x.id === id)?.cfUser ?? null;

  return (
    <ScrollView contentContainerStyle={s.container}>
      <Text style={s.title}>Diagnosa Diabetes</Text>
      <Text style={s.desc}>
        Halo {nama}, usia {usia} tahun ({gender}){"\n"}Pilih gejala yang kamu rasakan dan tingkat
        keyakinannya.
      </Text>

      {gejalaList.map((g) => {
        const val = getSelectedCf(g.id);
        return (
          <View key={g.id} style={s.card}>
            <Text style={s.gejala}>{g.nama}</Text>
            <View style={s.row}>
              {tingkatKeyakinan.map((tk) => {
                const active = val === tk.value;
                return (
                  <TouchableOpacity
                    key={tk.label}
                    onPress={() => toggleSelect(g.id, tk.value)}
                    style={[s.tkButton, active && s.active]}
                  >
                    <Text style={active ? s.activeText : s.tkText}>{tk.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        );
      })}

      <TouchableOpacity onPress={hitungCF} style={s.btn}>
        <Text style={s.btnText}>Lihat Hasil Diagnosa</Text>
      </TouchableOpacity>

      {result !== null && (
        <View style={s.resultBox}>
          <Text style={s.resultTitle}>Hasil Diagnosa</Text>
          <AnimatedCircularProgress progress={progressAnim} />
          <Text style={s.resultPercent}>{result}%</Text>

          {result >= 80 ? (
            <Text style={s.warning}>⚠️ Risiko tinggi, segera konsultasi dokter.</Text>
          ) : result >= 50 ? (
            <Text style={s.medium}>⚠️ Risiko sedang, jaga pola makan & olahraga.</Text>
          ) : (
            <Text style={s.safe}>✅ Risiko rendah, pertahankan gaya hidup sehat.</Text>
          )}

          <View style={s.breakWrap}>
            <Text style={s.breakTitle}>Kontribusi Tiap Gejala:</Text>
            {breakdown.map((b) => (
              <View key={b.label} style={s.breakRow}>
                <Text style={s.breakLabel}>{b.label}</Text>
                <Text style={s.breakVal}>{b.cf}%</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </ScrollView>
  );
}

/** Animasi Lingkaran */
function AnimatedCircularProgress({ progress }: any) {
  const size = 120;
  const strokeWidth = 10;
  const radius = size / 2 - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  const animated = progress.interpolate({
    inputRange: [0, 100],
    outputRange: [circumference, 0],
  });

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx="60" cy="60" r={radius} stroke="#eee" strokeWidth={strokeWidth} fill="none" />
      <AnimatedCircle
        cx="60"
        cy="60"
        r={radius}
        stroke="#007bff"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={animated}
        fill="none"
        rotation="-90"
        origin="60, 60"
      />
    </Svg>
  );
}

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const s = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#f4f8ff" },
  title: { fontSize: 22, fontWeight: "700", color: "#007bff", textAlign: "center" },
  desc: { textAlign: "center", color: "#555", marginVertical: 12 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    elevation: 3,
  },
  gejala: { fontWeight: "700", color: "#007bff", marginBottom: 8 },
  row: { flexDirection: "row", justifyContent: "space-around" },
  tkButton: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    width: "30%",
    alignItems: "center",
  },
  tkText: { color: "#333", fontWeight: "700" },
  active: { backgroundColor: "#007bff", borderColor: "#007bff" },
  activeText: { color: "#fff" },
  btn: { backgroundColor: "#007bff", borderRadius: 10, padding: 14, marginTop: 8 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "700" },
  resultBox: {
    marginTop: 18,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    elevation: 4,
    alignItems: "center",
  },
  resultTitle: { fontWeight: "700", color: "#007bff", fontSize: 16 },
  resultPercent: { fontSize: 26, fontWeight: "800", color: "#007bff", marginVertical: 10 },
  warning: { color: "#d9534f", textAlign: "center" },
  medium: { color: "#ff9800", textAlign: "center" },
  safe: { color: "#28a745", textAlign: "center" },
  breakWrap: { marginTop: 16, width: "100%" },
  breakTitle: { fontWeight: "700", color: "#007bff", marginBottom: 6 },
  breakRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
    paddingVertical: 6,
  },
  breakLabel: { color: "#333", flex: 1, flexWrap: "wrap" },
  breakVal: { color: "#007bff", fontWeight: "700" },
});

import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, useColorScheme, KeyboardAvoidingView, Platform, Alert, ScrollView } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Spacing, Radius } from "@/lib/theme";
import { useAppStore, UserRole } from "@/lib/store";
import { LinearGradient } from "expo-linear-gradient";
import { supabase } from "@/lib/supabase";

export default function LoginScreen() {
  const isDark = useColorScheme() === "dark";
  const C = {
    bg: isDark ? Colors.bgDark : Colors.bgLight,
    surface: isDark ? Colors.surfaceDark : Colors.surfaceLight,
    text: isDark ? Colors.textPrimaryDark : Colors.textPrimaryLight,
    sub: isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight,
    border: isDark ? Colors.borderDark : Colors.borderLight,
  };

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState<UserRole>("resident");
  const [societyName, setSocietyName] = useState("");
  const [societyIdInput, setSocietyIdInput] = useState("");
  const [flatNumber, setFlatNumber] = useState("");
  const [step, setStep] = useState(1); // 1: Phone, 2: OTP, 3: Details & Role, 4: Society
  const [loading, setLoading] = useState(false);

  const { setUser } = useAppStore();

  const handleSendOTP = () => {
    if (phone.length < 10) return;
    setStep(2);
    setOtp("1234"); // Pre-fill with demo OTP for instant login
  };

  const handleVerifyOTP = () => {
    if (otp.length < 4) return;
    setStep(3); // Go to Profile details
  };

  const handleProfileSubmit = () => {
    if (!name.trim()) return;
    setStep(4); // Go to Society setup
  };

  const handleFinalize = async () => {
    if (role === 'resident' && (!societyIdInput.trim() || !flatNumber.trim())) return;
    if (role === 'pramukh' && !societyName.trim()) return;

    setLoading(true);
    try {
      // 1. Authenticate with Supabase anonymously for now (since we skipped real OTP)
      // For a real app, use supabase.auth.signInWithOtp
      const { data: authData, error: authErr } = await supabase.auth.signInAnonymously();
      const userId = authData?.user?.id || 'temp-id-' + Date.now();

      let finalSocietyId = societyIdInput;

      // 2. If Pramukh, create Society
      if (role === 'pramukh') {
        const { data: socData, error: socErr } = await supabase
          .from('societies')
          .insert({ name: societyName, pramukh_id: userId })
          .select()
          .single();
        
        if (socErr) throw socErr;
        finalSocietyId = socData.id;
      }

      // 3. Create User Profile
      const { data: userData, error: userErr } = await supabase
        .from('users')
        .insert({
          id: userId,
          phone,
          name,
          role,
          flat_number: role === 'resident' ? flatNumber : null,
          society_id: finalSocietyId,
        })
        .select()
        .single();
        
      if (userErr) throw userErr;

      // 4. Update Local Store
      setUser({
        id: userData.id,
        name: userData.name,
        phone: userData.phone,
        role: userData.role as UserRole,
        flatNumber: userData.flat_number,
        societyId: userData.society_id,
        langPref: "en",
      });

      router.replace("/(tabs)");

    } catch (err: any) {
      console.log("Supabase Error:", err.message);
      // Fallback for demo testing if tables don't exist yet!
      Alert.alert("Demo Mode Active", "Supabase tables not found. Proceeding with local mock session.");
      setUser({
        id: 'mock-user-' + Date.now(),
        name: name,
        phone: phone,
        role: role,
        flatNumber: role === 'resident' ? flatNumber : null,
        societyId: role === 'pramukh' ? 'mock-soc-123' : societyIdInput,
        langPref: "en",
      });
      router.replace("/(tabs)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={[s.root, { backgroundColor: C.bg }]}>
      <LinearGradient colors={[Colors.saffron + "20", "transparent"]} style={StyleSheet.absoluteFill} />
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={s.content}>
          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingVertical: 40 }}>
            
            <View style={s.topSection}>
              <View style={s.logoCircle}>
                <Text style={{ fontSize: 40 }}>⚖️</Text>
              </View>
              <Text style={[s.title, { color: C.text }]}>AI Panchayat</Text>
              <Text style={[s.subtitle, { color: C.sub }]}>The Digital Referee for Your Society</Text>
            </View>

            <View style={s.form}>
              {step === 1 && (
                <>
                  <Text style={[s.label, { color: C.text }]}>Mobile Number</Text>
                  <View style={[s.inputWrapper, { borderColor: C.border, backgroundColor: C.surface }]}>
                    <Text style={[s.prefix, { color: C.text }]}>+91</Text>
                    <TextInput style={[s.input, { color: C.text }]} placeholder="Enter 10 digit number" placeholderTextColor={C.sub} keyboardType="phone-pad" maxLength={10} value={phone} onChangeText={setPhone} autoFocus />
                  </View>
                  <TouchableOpacity style={[s.btn, { backgroundColor: phone.length === 10 ? Colors.saffron : C.sub }]} onPress={handleSendOTP} disabled={phone.length < 10}>
                    <Text style={s.btnTxt}>Send OTP</Text>
                  </TouchableOpacity>
                </>
              )}

              {step === 2 && (
                <>
                  <Text style={[s.label, { color: C.text }]}>Enter 4-digit OTP</Text>
                  <Text style={[s.hint, { color: C.sub }]}>Sent to +91 {phone}</Text>
                  <View style={s.otpRow}>
                    {[1, 2, 3, 4].map((i) => (
                      <View key={i} style={[s.otpBox, { borderColor: otp.length >= i ? Colors.saffron : C.border, backgroundColor: C.surface }]}>
                        <Text style={[s.otpChar, { color: C.text }]}>{otp[i - 1] || ""}</Text>
                      </View>
                    ))}
                    <TextInput style={s.hiddenInput} keyboardType="number-pad" maxLength={4} value={otp} onChangeText={setOtp} autoFocus />
                  </View>
                  <TouchableOpacity style={[s.btn, { backgroundColor: otp.length === 4 ? Colors.saffron : C.sub }]} onPress={handleVerifyOTP} disabled={otp.length < 4}>
                    <Text style={s.btnTxt}>Verify & Continue</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={s.resend} onPress={() => setStep(1)}>
                    <Text style={{ color: Colors.trust }}>Change Number</Text>
                  </TouchableOpacity>
                </>
              )}

              {step === 3 && (
                <>
                  <Text style={[s.label, { color: C.text }]}>Your Name</Text>
                  <View style={[s.inputWrapper, { borderColor: C.border, backgroundColor: C.surface, marginBottom: 20 }]}>
                    <TextInput style={[s.input, { color: C.text }]} placeholder="John Doe" placeholderTextColor={C.sub} value={name} onChangeText={setName} autoFocus />
                  </View>

                  <Text style={[s.label, { color: C.text }]}>I am a...</Text>
                  <View style={s.roleRow}>
                    <TouchableOpacity 
                      style={[s.roleCard, { borderColor: role === 'resident' ? Colors.saffron : C.border, backgroundColor: role === 'resident' ? Colors.saffron + '10' : C.surface }]}
                      onPress={() => setRole('resident')}
                    >
                      <Text style={{fontSize: 24, marginBottom: 8}}>👨‍👩‍👧</Text>
                      <Text style={[s.roleTxt, { color: role === 'resident' ? Colors.saffron : C.text }]}>Flat Holder</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={[s.roleCard, { borderColor: role === 'pramukh' ? Colors.trust : C.border, backgroundColor: role === 'pramukh' ? Colors.trust + '10' : C.surface }]}
                      onPress={() => setRole('pramukh')}
                    >
                      <Text style={{fontSize: 24, marginBottom: 8}}>👑</Text>
                      <Text style={[s.roleTxt, { color: role === 'pramukh' ? Colors.trust : C.text }]}>Pramukh</Text>
                    </TouchableOpacity>
                  </View>

                  <TouchableOpacity style={[s.btn, { backgroundColor: name ? Colors.saffron : C.sub, marginTop: 32 }]} onPress={handleProfileSubmit} disabled={!name}>
                    <Text style={s.btnTxt}>Next</Text>
                  </TouchableOpacity>
                </>
              )}

              {step === 4 && role === 'pramukh' && (
                <>
                  <Text style={[s.label, { color: C.text }]}>Create Virtual Society</Text>
                  <Text style={[s.hint, { color: C.sub }]}>As Pramukh, you will manage this society.</Text>
                  <View style={[s.inputWrapper, { borderColor: C.border, backgroundColor: C.surface }]}>
                    <TextInput style={[s.input, { color: C.text }]} placeholder="e.g. Gokuldham Society" placeholderTextColor={C.sub} value={societyName} onChangeText={setSocietyName} autoFocus />
                  </View>

                  <TouchableOpacity style={[s.btn, { backgroundColor: societyName ? Colors.trust : C.sub, marginTop: 32 }]} onPress={handleFinalize} disabled={!societyName || loading}>
                    <Text style={s.btnTxt}>{loading ? "Creating..." : "Create & Enter"}</Text>
                  </TouchableOpacity>
                </>
              )}

              {step === 4 && role === 'resident' && (
                <>
                  <Text style={[s.label, { color: C.text }]}>Join Society</Text>
                  <Text style={[s.hint, { color: C.sub }]}>Ask your Pramukh for the Society ID.</Text>
                  
                  <View style={[s.inputWrapper, { borderColor: C.border, backgroundColor: C.surface, marginBottom: 16 }]}>
                    <TextInput style={[s.input, { color: C.text }]} placeholder="Society ID" placeholderTextColor={C.sub} value={societyIdInput} onChangeText={setSocietyIdInput} autoFocus />
                  </View>

                  <Text style={[s.label, { color: C.text }]}>Flat / Villa Number</Text>
                  <View style={[s.inputWrapper, { borderColor: C.border, backgroundColor: C.surface }]}>
                    <TextInput style={[s.input, { color: C.text }]} placeholder="e.g. A-101" placeholderTextColor={C.sub} value={flatNumber} onChangeText={setFlatNumber} />
                  </View>

                  <TouchableOpacity style={[s.btn, { backgroundColor: societyIdInput && flatNumber ? Colors.saffron : C.sub, marginTop: 32 }]} onPress={handleFinalize} disabled={!societyIdInput || !flatNumber || loading}>
                    <Text style={s.btnTxt}>{loading ? "Joining..." : "Join & Enter"}</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1, paddingHorizontal: Spacing.xl },
  topSection: { alignItems: "center", marginBottom: 40 },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#fff", alignItems: "center", justifyContent: "center", elevation: 10, shadowColor: Colors.saffron, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8 },
  title: { fontSize: 32, fontFamily: "Inter_700Bold", marginTop: 24 },
  subtitle: { fontSize: 16, fontFamily: "Inter_400Regular", marginTop: 8, textAlign: "center" },
  form: { width: "100%" },
  label: { fontSize: 14, fontFamily: "Inter_600SemiBold", marginBottom: 12 },
  inputWrapper: { flexDirection: "row", alignItems: "center", borderWidth: 1, borderRadius: Radius.md, paddingHorizontal: 16, height: 56 },
  prefix: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginRight: 12 },
  input: { flex: 1, fontSize: 16, fontFamily: "Inter_500Medium" },
  btn: { height: 56, borderRadius: Radius.md, alignItems: "center", justifyContent: "center", marginTop: 24 },
  btnTxt: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
  hint: { fontSize: 14, marginBottom: 24 },
  otpRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 24, position: "relative" },
  otpBox: { width: "22%", height: 64, borderWidth: 2, borderRadius: Radius.md, alignItems: "center", justifyContent: "center" },
  otpChar: { fontSize: 24, fontFamily: "Inter_700Bold" },
  hiddenInput: { ...StyleSheet.absoluteFillObject, opacity: 0 },
  resend: { alignItems: "center", marginTop: 24 },
  roleRow: { flexDirection: "row", justifyContent: "space-between", gap: 12 },
  roleCard: { flex: 1, borderWidth: 2, borderRadius: Radius.lg, padding: 20, alignItems: "center", justifyContent: "center" },
  roleTxt: { fontSize: 16, fontFamily: "Inter_700Bold" }
});

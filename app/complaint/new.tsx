import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme, ActivityIndicator } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Spacing, Radius } from "@/lib/theme";
import { LinearGradient } from "expo-linear-gradient";
import * as Haptics from "expo-haptics";
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, withSequence } from "react-native-reanimated";

export default function NewComplaintScreen() {
  const isDark = useColorScheme() === "dark";
  const C = {
    bg: isDark ? Colors.bgDark : Colors.bgLight,
    text: isDark ? Colors.textPrimaryDark : Colors.textPrimaryLight,
    sub: isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight,
  };

  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcription, setTranscription] = useState("");
  const pulse = useSharedValue(1);

  const animatedMicStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording
      setIsRecording(false);
      pulse.value = withTiming(1);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      
      // Simulate AI processing
      setIsProcessing(true);
      setTimeout(() => {
        setTranscription("मेरे फ्लैट 402 में पानी का पाइप टूट गया है, बहुत लीकेज हो रही है। (Broken water pipe in flat 402, heavy leakage)");
        setIsProcessing(false);
      }, 2000);
    } else {
      // Start recording
      setIsRecording(true);
      setTranscription("");
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 500 }),
          withTiming(1, { duration: 500 })
        ),
        -1,
        true
      );
    }
  };

  return (
    <View style={[s.root, { backgroundColor: C.bg }]}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ fontSize: 18, color: Colors.saffron }}>Cancel</Text>
          </TouchableOpacity>
          <Text style={[s.headerTitle, { color: C.text }]}>New Complaint</Text>
          <View style={{ width: 50 }} />
        </View>

        <View style={s.content}>
          <Text style={[s.instruction, { color: C.text }]}>
            {isRecording ? "Listening..." : "What is the issue?"}
          </Text>
          <Text style={[s.subInstruction, { color: C.sub }]}>
            Speak in your preferred language (Hindi, English, Marathi, etc.)
          </Text>

          <View style={s.micContainer}>
            <TouchableOpacity 
              onPress={toggleRecording} 
              activeOpacity={0.8}
              disabled={isProcessing}
            >
              <Animated.View style={[s.micCircle, animatedMicStyle]}>
                <LinearGradient
                  colors={[Colors.saffron, Colors.saffronDark]}
                  style={s.micGradient}
                >
                  <Text style={s.micEmoji}>{isRecording ? "⏹️" : "🎤"}</Text>
                </LinearGradient>
              </Animated.View>
            </TouchableOpacity>
            
            {isRecording && (
               <Text style={[s.recordingHint, { color: Colors.saffron }]}>Recording...</Text>
            )}
          </View>

          <View style={s.transcriptionBox}>
            {isProcessing ? (
              <View style={s.processingContainer}>
                <ActivityIndicator color={Colors.saffron} size="large" />
                <Text style={[s.processingTxt, { color: C.sub }]}>AI is transcribing and classifying...</Text>
              </View>
            ) : transcription ? (
              <View style={s.resultContainer}>
                <View style={s.resultHeader}>
                  <Text style={[s.transLabel, { color: C.sub }]}>AI TRANSCRIPTION</Text>
                  <View style={s.verifiedBadge}>
                    <Text style={s.verifiedTxt}>✓ CLASSIFIED</Text>
                  </View>
                </View>
                <Text style={[s.transText, { color: C.text }]}>{transcription}</Text>
                
                <View style={s.classificationCard}>
                   <View style={s.classRow}>
                      <Text style={s.classLabel}>Category:</Text>
                      <Text style={s.classVal}>💧 Plumbing</Text>
                   </View>
                   <View style={s.classRow}>
                      <Text style={s.classLabel}>Urgency:</Text>
                      <Text style={[s.classVal, { color: Colors.danger }]}>High (Urgent)</Text>
                   </View>
                </View>

                <TouchableOpacity 
                  style={s.submitBtn}
                  onPress={() => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    router.back();
                  }}
                >
                  <Text style={s.submitBtnTxt}>Create Ticket →</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity style={s.typeInstead}>
                 <Text style={{ color: C.sub }}>or tap here to type instead</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: Spacing.md, paddingVertical: 10 },
  headerTitle: { fontSize: 17, fontFamily: "Inter_600SemiBold" },
  content: { flex: 1, alignItems: "center", paddingTop: 40, paddingHorizontal: Spacing.lg },
  instruction: { fontSize: 28, fontFamily: "Inter_700Bold", textAlign: "center" },
  subInstruction: { fontSize: 15, fontFamily: "Inter_400Regular", textAlign: "center", marginTop: 10, lineHeight: 22 },
  micContainer: { marginVertical: 60, alignItems: "center" },
  micCircle: { width: 120, height: 120, borderRadius: 60, elevation: 10, shadowColor: Colors.saffron, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 12 },
  micGradient: { width: 120, height: 120, borderRadius: 60, alignItems: "center", justifyContent: "center" },
  micEmoji: { fontSize: 48 },
  recordingHint: { marginTop: 20, fontSize: 16, fontFamily: "Inter_600SemiBold" },
  transcriptionBox: { width: "100%", minHeight: 150 },
  processingContainer: { alignItems: "center", gap: 16 },
  processingTxt: { fontSize: 14, fontFamily: "Inter_500Medium" },
  resultContainer: { width: "100%", gap: 12 },
  resultHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  transLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 1 },
  verifiedBadge: { backgroundColor: Colors.success + "20", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  verifiedTxt: { color: Colors.success, fontSize: 10, fontFamily: "Inter_700Bold" },
  transText: { fontSize: 16, fontFamily: "Inter_500Medium", lineHeight: 24 },
  classificationCard: { backgroundColor: "rgba(0,0,0,0.03)", padding: 16, borderRadius: Radius.md, gap: 8 },
  classRow: { flexDirection: "row", justifyContent: "space-between" },
  classLabel: { fontSize: 13, color: "#888" },
  classVal: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  submitBtn: { backgroundColor: Colors.saffron, paddingVertical: 16, borderRadius: Radius.md, alignItems: "center", marginTop: 10 },
  submitBtnTxt: { color: "#fff", fontSize: 16, fontFamily: "Inter_700Bold" },
  typeInstead: { marginTop: 20 },
});

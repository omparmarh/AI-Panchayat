import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, useColorScheme, KeyboardAvoidingView, Platform } from "react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Spacing, Radius } from "@/lib/theme";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  citation?: string;
}

export default function BylawBotScreen() {
  const isDark = useColorScheme() === "dark";
  const C = {
    bg: isDark ? Colors.bgDark : Colors.bgLight,
    card: isDark ? Colors.surfaceDark : Colors.surfaceLight,
    text: isDark ? Colors.textPrimaryDark : Colors.textPrimaryLight,
    sub: isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight,
    border: isDark ? Colors.borderDark : Colors.borderLight,
  };

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", text: "नमस्ते! मैं आपका बायलॉ बॉट हूँ। आप अपनी सोसाइटी के नियमों के बारे में मुझसे कुछ भी पूछ सकते हैं।\n\n(Hello! I am your Bylaw Bot. You can ask me anything about your society rules.)", sender: "bot" }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response with citation
    setTimeout(() => {
      let botMsg: Message;
      if (input.toLowerCase().includes("balcony") || input.toLowerCase().includes("रविवार") || input.toLowerCase().includes("sunday")) {
        botMsg = {
          id: (Date.now() + 1).toString(),
          text: "नहीं। आपके सोसाइटी के नियम 14.2 के अनुसार, रविवार को और रात 10 बजे से सुबह 7 बजे के बीच निर्माण कार्य नहीं किया जा सकता।\n\n(No. Per Rule 14.2, construction is not allowed on Sundays or between 10 PM–7 AM.)",
          sender: "bot",
          citation: "Rule 14.2"
        };
      } else {
        botMsg = {
          id: (Date.now() + 1).toString(),
          text: "I'll check the society bylaws for that. One moment...\n\nAccording to the rules, maintenance for common areas is handled by the committee, but individual flat repairs are the owner's responsibility.",
          sender: "bot",
          citation: "Clause 7.1"
        };
      }
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
    }, 1500);
  };

  return (
    <View style={[s.root, { backgroundColor: C.bg }]}>
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ fontSize: 24 }}>✕</Text>
          </TouchableOpacity>
          <View style={s.headerTitleContainer}>
            <Text style={[s.headerTitle, { color: C.text }]}>Bylaw Bot</Text>
            <View style={s.onlineBadge}><View style={s.onlineDot} /><Text style={s.onlineTxt}>RAG AI</Text></View>
          </View>
          <TouchableOpacity>
            <Text style={{ fontSize: 13, color: Colors.saffron }}>EN | हिं</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          ref={scrollRef}
          style={s.chatArea}
          contentContainerStyle={{ padding: Spacing.md }}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((m) => (
            <View key={m.id} style={[s.msgWrapper, m.sender === "user" ? s.userWrapper : s.botWrapper]}>
              <View style={[
                s.bubble,
                m.sender === "user" ? s.userBubble : [s.botBubble, { backgroundColor: C.card, borderColor: C.border }]
              ]}>
                <Text style={[s.msgText, { color: m.sender === "user" ? "#fff" : C.text }]}>{m.text}</Text>
                {m.citation && (
                  <View style={s.citationBadge}>
                    <Text style={s.citationTxt}>{m.citation}</Text>
                  </View>
                )}
              </View>
            </View>
          ))}
          {isTyping && (
            <View style={s.botWrapper}>
              <View style={[s.bubble, s.botBubble, { backgroundColor: C.card, borderColor: C.border }]}>
                <Text style={[s.msgText, { color: C.sub }]}>Thinking...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={10}>
          <View style={[s.inputArea, { borderTopColor: C.border, backgroundColor: C.bg }]}>
            <TextInput
              style={[s.input, { backgroundColor: isDark ? "#252320" : "#F0EDE8", color: C.text }]}
              placeholder="Ask about rules, renovation, parking..."
              placeholderTextColor={C.sub}
              value={input}
              onChangeText={setInput}
              multiline
            />
            <TouchableOpacity
              style={[s.sendBtn, { backgroundColor: input.trim() ? Colors.saffron : C.sub }]}
              onPress={sendMessage}
              disabled={!input.trim()}
            >
              <Text style={s.sendIcon}>↑</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: Spacing.md, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#ccc" },
  headerTitleContainer: { alignItems: "center" },
  headerTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  onlineBadge: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 2 },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.success },
  onlineTxt: { fontSize: 9, fontFamily: "Inter_700Bold", color: Colors.success },
  chatArea: { flex: 1 },
  msgWrapper: { marginBottom: 16, maxWidth: "85%" },
  userWrapper: { alignSelf: "flex-end" },
  botWrapper: { alignSelf: "flex-start" },
  bubble: { padding: 14, borderRadius: 20, position: "relative" },
  userBubble: { backgroundColor: Colors.saffron, borderBottomRightRadius: 4 },
  botBubble: { borderBottomLeftRadius: 4, borderWidth: 1 },
  msgText: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22 },
  citationBadge: { alignSelf: "flex-start", backgroundColor: Colors.trust + "15", paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginTop: 10 },
  citationTxt: { color: Colors.trust, fontSize: 11, fontFamily: "Inter_700Bold" },
  inputArea: { flexDirection: "row", alignItems: "center", padding: 12, gap: 10, paddingBottom: Platform.OS === 'ios' ? 24 : 12 },
  input: { flex: 1, borderRadius: 24, paddingHorizontal: 16, paddingVertical: 10, fontSize: 14, maxHeight: 100 },
  sendBtn: { width: 44, height: 44, borderRadius: 22, alignItems: "center", justifyContent: "center" },
  sendIcon: { color: "#fff", fontSize: 24, fontWeight: "bold" },
});

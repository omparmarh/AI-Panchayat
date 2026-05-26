import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, useColorScheme } from "react-native";
import { Colors, Spacing, Radius, categoryIcons } from "@/lib/theme";
import { useAppStore } from "@/lib/store";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";

export default function SecretaryScreen() {
  const isDark = useColorScheme() === "dark";
  const C = {
    bg: isDark ? Colors.bgDark : Colors.bgLight,
    card: isDark ? Colors.surfaceDark : Colors.surfaceLight,
    text: isDark ? Colors.textPrimaryDark : Colors.textPrimaryLight,
    sub: isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight,
    border: isDark ? Colors.borderDark : Colors.borderLight,
  };

  const user = useAppStore(s => s.user);
  const vendors: any[] = []; // TODO: fetch from Supabase
  const briefing = { messages_processed: 0, urgent: [], briefing: [] };

  return (
    <View style={[s.root, { backgroundColor: C.bg }]}>
      <SafeAreaView edges={["top"]}>
        <View style={s.header}>
          <Text style={[s.title, { color: C.text }]}>Secretary Dashboard</Text>
          <Text style={[s.sub, { color: C.sub }]}>Admin Control Center</Text>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: Spacing.md, paddingBottom: 40 }}>
        {/* Full AI Briefing */}
        <View style={[s.briefCard, { backgroundColor: C.card, borderColor: C.border }]}>
          <View style={s.briefHeader}>
            <Text style={{ fontSize: 24 }}>🧠</Text>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[s.briefTitle, { color: C.text }]}>Drama Filter Summary</Text>
              <Text style={[s.briefMeta, { color: C.sub }]}>From {briefing.messages_processed} WhatsApp messages</Text>
            </View>
          </View>

          <View style={s.urgentSection}>
            {briefing.urgent.map((u, i) => (
              <View key={i} style={[s.urgentRow, { backgroundColor: Colors.danger + "15" }]}>
                <Text style={[s.urgentTxt, { color: Colors.danger }]}>{u}</Text>
              </View>
            ))}
          </View>

          {briefing.briefing.map((item, i) => (
            <View key={i} style={[s.pointRow, { borderTopColor: C.border }]}>
              <Text style={[s.pointNum, { color: Colors.saffron }]}>{i + 1}</Text>
              <Text style={[s.pointTxt, { color: C.text }]}>{item}</Text>
            </View>
          ))}

          <TouchableOpacity style={s.actionBtn}>
            <LinearGradient colors={[Colors.saffron, Colors.saffronDark]} style={s.actionBtnGradient}>
              <Text style={s.actionBtnTxt}>Auto-Create Tickets for All Issues</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Ticket Stats */}
        <Text style={[s.section, { color: C.text }]}>Ticket Status</Text>
        <View style={s.statGrid}>
          {[
            { label: "Open", count: 2, color: Colors.warning },
            { label: "Assigned", count: 5, color: Colors.trust },
            { label: "In Progress", count: 3, color: Colors.saffron },
            { label: "Resolved", count: 24, color: Colors.success },
          ].map((stat) => (
            <View key={stat.label} style={[s.statCard, { backgroundColor: C.card, borderColor: C.border }]}>
              <Text style={[s.statCount, { color: stat.color }]}>{stat.count}</Text>
              <Text style={[s.statLabel, { color: C.sub }]}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Recent Activity */}
        <View style={s.sectionHeader}>
          <Text style={[s.section, { color: C.text, marginTop: 0 }]}>Vendor Status</Text>
          <TouchableOpacity><Text style={{ color: Colors.trust }}>Manage All</Text></TouchableOpacity>
        </View>

        {vendors.length === 0 ? (
          <View style={{ padding: 20, alignItems: "center" }}>
            <Text style={{ fontSize: 32 }}>🔧</Text>
            <Text style={[s.sub, { color: C.sub, textAlign: "center", marginTop: 8 }]}>No vendors yet. Add them from the Society settings.</Text>
          </View>
        ) : vendors.map((v: any) => (
          <View key={v.id} style={[s.vendorRow, { backgroundColor: C.card, borderColor: C.border }]}>
            <View style={[s.vendorIcon, { backgroundColor: Colors.saffron + "10" }]}>
              <Text style={{ fontSize: 20 }}>{categoryIcons[v.category] || "🔧"}</Text>
            </View>
            <View style={{ flex: 1, marginLeft: 12 }}>
              <Text style={[s.vendorName, { color: C.text }]}>{v.name}</Text>
              <Text style={[s.vendorCat, { color: C.sub }]}>{v.category.charAt(0).toUpperCase() + v.category.slice(1)}</Text>
            </View>
            <View style={{ alignItems: "flex-end" }}>
              <Text style={[s.vendorRating, { color: Colors.warning }]}>★ {v.rating}</Text>
              <View style={[s.statusDot, { backgroundColor: v.active ? Colors.success : Colors.danger }]} />
            </View>
          </View>
        ))}

        {/* Quick Tools */}
        <Text style={[s.section, { color: C.text }]}>Admin Tools</Text>
        <View style={s.toolsGrid}>
          {[
            { label: "Upload Bylaws", icon: "📁", color: "#4A90E2" },
            { label: "Finance Audit", icon: "📊", color: "#50E3C2" },
            { label: "Member Approvals", icon: "👥", color: "#F5A623" },
            { label: "Meeting Minutes", icon: "📝", color: "#BD10E0" },
          ].map((tool) => (
            <TouchableOpacity key={tool.label} style={[s.toolCard, { backgroundColor: C.card, borderColor: C.border }]}>
              <View style={[s.toolIcon, { backgroundColor: tool.color + "15" }]}>
                <Text style={{ fontSize: 24 }}>{tool.icon}</Text>
              </View>
              <Text style={[s.toolLabel, { color: C.text }]}>{tool.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  header: { paddingHorizontal: Spacing.md, paddingTop: Spacing.md, paddingBottom: 8 },
  title: { fontSize: 26, fontFamily: "Inter_700Bold" },
  sub: { fontSize: 13, fontFamily: "Inter_400Regular", marginTop: 2 },
  briefCard: { borderRadius: Radius.lg, borderWidth: 1, padding: Spacing.md, marginBottom: Spacing.md },
  briefHeader: { flexDirection: "row", alignItems: "center", marginBottom: Spacing.md },
  briefTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  briefMeta: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  urgentSection: { marginBottom: Spacing.sm },
  urgentRow: { padding: 10, borderRadius: Radius.md, marginBottom: 8 },
  urgentTxt: { fontSize: 13, fontFamily: "Inter_600SemiBold" },
  pointRow: { flexDirection: "row", paddingVertical: 12, borderTopWidth: StyleSheet.hairlineWidth },
  pointNum: { fontSize: 14, fontFamily: "Inter_700Bold", width: 24 },
  pointTxt: { flex: 1, fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 20 },
  actionBtn: { marginTop: Spacing.sm },
  actionBtnGradient: { paddingVertical: 14, borderRadius: Radius.md, alignItems: "center" },
  actionBtnTxt: { color: "#fff", fontSize: 14, fontFamily: "Inter_600SemiBold" },
  section: { fontSize: 17, fontFamily: "Inter_600SemiBold", marginBottom: Spacing.sm, marginTop: Spacing.lg },
  sectionHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: Spacing.lg, marginBottom: Spacing.sm },
  statGrid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  statCard: { width: "48%", padding: Spacing.md, borderRadius: Radius.lg, borderWidth: 1, alignItems: "center" },
  statCount: { fontSize: 24, fontFamily: "Inter_700Bold" },
  statLabel: { fontSize: 12, fontFamily: "Inter_500Medium", marginTop: 4 },
  vendorRow: { flexDirection: "row", alignItems: "center", padding: Spacing.md, borderRadius: Radius.lg, borderWidth: 1, marginBottom: 8 },
  vendorIcon: { width: 44, height: 44, borderRadius: Radius.md, alignItems: "center", justifyContent: "center" },
  vendorName: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  vendorCat: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  vendorRating: { fontSize: 12, fontFamily: "Inter_600SemiBold" },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  toolsGrid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  toolCard: { width: "48%", padding: Spacing.md, borderRadius: Radius.lg, borderWidth: 1, alignItems: "center", gap: 12 },
  toolIcon: { width: 56, height: 56, borderRadius: Radius.xl, alignItems: "center", justifyContent: "center" },
  toolLabel: { fontSize: 13, fontFamily: "Inter_500Medium", textAlign: "center" },
});

import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Spacing, Radius, categoryIcons } from "@/lib/theme";
// TODO: fetch real ticket from Supabase using id
import { LinearGradient } from "expo-linear-gradient";

const STATUS_COLORS: Record<string, string> = { open: Colors.warning, assigned: Colors.trust, in_progress: Colors.saffron, resolved: Colors.success, closed: "#999" };
const URGENCY_COLORS = ["", "#18A86A", "#F5A623", "#E8291A"];
const URGENCY_LABELS = ["", "Low", "Medium", "High"];

export default function TicketDetailScreen() {
  const { id } = useLocalSearchParams();
  const isDark = useColorScheme() === "dark";
  const C = {
    bg: isDark ? Colors.bgDark : Colors.bgLight,
    card: isDark ? Colors.surfaceDark : Colors.surfaceLight,
    text: isDark ? Colors.textPrimaryDark : Colors.textPrimaryLight,
    sub: isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight,
    border: isDark ? Colors.borderDark : Colors.borderLight,
  };

  // TODO: Replace with Supabase fetch: supabase.from('tickets').select('*').eq('id', id).single()
  const ticket: any = null;

  if (!ticket) {
    return (
      <View style={[s.root, { backgroundColor: C.bg, alignItems: "center", justifyContent: "center" }]}>
        <Text style={{ fontSize: 40, marginBottom: 16 }}>🎫</Text>
        <Text style={[s.title, { color: C.text, textAlign: "center" }]}>Ticket not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
          <Text style={{ color: Colors.saffron, fontFamily: "Inter_600SemiBold" }}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={[s.root, { backgroundColor: C.bg }]}>
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <View style={s.header}>
          <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
            <Text style={{ fontSize: 24, color: C.text }}>←</Text>
          </TouchableOpacity>
          <Text style={[s.headerTitle, { color: C.text }]}>Ticket Detail</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: Spacing.md }}>
          <View style={s.statusRow}>
            <View style={[s.statusPill, { backgroundColor: STATUS_COLORS[ticket.status] + "20" }]}>
              <View style={[s.statusDot, { backgroundColor: STATUS_COLORS[ticket.status] }]} />
              <Text style={[s.statusTxt, { color: STATUS_COLORS[ticket.status] }]}>{ticket.status.toUpperCase()}</Text>
            </View>
            <Text style={[s.ticketId, { color: C.sub }]}>ID: {ticket.id}</Text>
          </View>

          <Text style={[s.title, { color: C.text }]}>{ticket.subcategory}</Text>
          <Text style={[s.timestamp, { color: C.sub }]}>Reported on {new Date(ticket.createdAt).toLocaleString()}</Text>

          <View style={[s.card, { backgroundColor: C.card, borderColor: C.border }]}>
            <View style={s.infoRow}>
               <View style={s.infoItem}>
                  <Text style={[s.infoLabel, { color: C.sub }]}>CATEGORY</Text>
                  <View style={s.valRow}>
                    <Text style={{ fontSize: 16 }}>{categoryIcons[ticket.category]}</Text>
                    <Text style={[s.infoVal, { color: C.text }]}>{ticket.category.charAt(0).toUpperCase() + ticket.category.slice(1)}</Text>
                  </View>
               </View>
               <View style={s.infoItem}>
                  <Text style={[s.infoLabel, { color: C.sub }]}>URGENCY</Text>
                  <Text style={[s.infoVal, { color: URGENCY_COLORS[ticket.urgency] }]}>{URGENCY_LABELS[ticket.urgency]}</Text>
               </View>
            </View>
          </View>

          <Text style={[s.sectionTitle, { color: C.text }]}>Description</Text>
          <View style={[s.card, { backgroundColor: C.card, borderColor: C.border }]}>
            <Text style={[s.descTxt, { color: C.text }]}>{ticket.description}</Text>
          </View>
        </ScrollView>

        <View style={[s.footer, { backgroundColor: C.card, borderTopColor: C.border }]}>
          <TouchableOpacity style={[s.footerBtn, { borderColor: Colors.saffron, borderWidth: 1 }]}>
             <Text style={[s.footerBtnTxt, { color: Colors.saffron }]}>Message Resident</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.footerBtn, { backgroundColor: Colors.saffron }]}>
             <Text style={[s.footerBtnTxt, { color: '#fff' }]}>Update Status</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: Spacing.md, paddingVertical: 12 },
  backBtn: { width: 40, height: 40, alignItems: "center", justifyContent: "center" },
  headerTitle: { fontSize: 16, fontFamily: "Inter_700Bold" },
  statusRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  statusPill: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.full },
  statusDot: { width: 6, height: 6, borderRadius: 3 },
  statusTxt: { fontSize: 11, fontFamily: "Inter_700Bold" },
  ticketId: { fontSize: 12, fontFamily: "Inter_500Medium" },
  title: { fontSize: 24, fontFamily: "Inter_700Bold", marginBottom: 6 },
  timestamp: { fontSize: 13, fontFamily: "Inter_400Regular", marginBottom: 24 },
  card: { padding: 16, borderRadius: Radius.lg, borderWidth: 1, marginBottom: 20 },
  infoRow: { flexDirection: "row", justifyContent: "space-between" },
  infoItem: { flex: 1 },
  infoLabel: { fontSize: 10, fontFamily: "Inter_700Bold", letterSpacing: 0.5, marginBottom: 6 },
  valRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  infoVal: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  divider: { height: 1, marginVertical: 16 },
  sectionTitle: { fontSize: 16, fontFamily: "Inter_600SemiBold", marginBottom: 12 },
  descTxt: { fontSize: 14, fontFamily: "Inter_400Regular", lineHeight: 22 },
  vendorInfo: { flexDirection: "row", alignItems: "center" },
  vendorIcon: { width: 50, height: 50, borderRadius: Radius.md, alignItems: "center", justifyContent: "center" },
  vendorName: { fontSize: 15, fontFamily: "Inter_600SemiBold" },
  vendorSub: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  callBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.success + "15", alignItems: "center", justifyContent: "center" },
  unassigned: { alignItems: "center", paddingVertical: 10 },
  unassignedTxt: { fontSize: 13, marginBottom: 12 },
  assignBtn: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: Radius.md, backgroundColor: Colors.trust },
  assignBtnTxt: { color: "#fff", fontSize: 13, fontFamily: "Inter_600SemiBold" },
  timeline: { paddingLeft: 8, marginTop: 4 },
  timelineItem: { flexDirection: "row", gap: 16, paddingBottom: 24, position: "relative" },
  timelineDot: { width: 12, height: 12, borderRadius: 6, zIndex: 1 },
  timelineContent: { flex: 1, top: -4 },
  timelineTitle: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
  timelineTime: { fontSize: 12, marginTop: 2 },
  footer: { flexDirection: "row", padding: Spacing.md, gap: 12, borderTopWidth: 1 },
  footerBtn: { flex: 1, height: 50, borderRadius: Radius.md, alignItems: "center", justifyContent: "center" },
  footerBtnTxt: { fontSize: 14, fontFamily: "Inter_600SemiBold" },
});

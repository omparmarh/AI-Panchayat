import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, useColorScheme, TextInput } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Colors, Spacing, Radius, categoryIcons } from "@/lib/theme";
import { useAppStore } from "@/lib/store";
import { SafeAreaView } from "react-native-safe-area-context";

const STATUS_COLORS: Record<string,string> = { open: Colors.warning, assigned: Colors.trust, in_progress: Colors.saffron, resolved: Colors.success, closed: "#999" };
const STATUS_LABELS: Record<string,string> = { open:"Open", assigned:"Assigned", in_progress:"In Progress", resolved:"Resolved", closed:"Closed" };
const URGENCY_COLORS = ["","#18A86A","#F5A623","#E8291A"];

const timeAgo = (iso: string) => { const m=Math.floor((Date.now()-new Date(iso).getTime())/60000); if(m<60)return `${m}m ago`; if(m<1440)return `${Math.floor(m/60)}h ago`; return`${Math.floor(m/1440)}d ago`; };

export default function ComplaintsScreen() {
  const isDark = useColorScheme() === "dark";
  const C = { bg:isDark?Colors.bgDark:Colors.bgLight, card:isDark?Colors.surfaceDark:Colors.surfaceLight, text:isDark?Colors.textPrimaryDark:Colors.textPrimaryLight, sub:isDark?Colors.textSecondaryDark:Colors.textSecondaryLight, border:isDark?Colors.borderDark:Colors.borderLight };
  const user = useAppStore(s=>s.user);
  const [filter, setFilter] = useState<string>("all");
  const tickets: any[] = []; // TODO: fetch from Supabase

  const filters = ["all","open","assigned","in_progress","resolved"];

  return (
    <View style={[s.root,{backgroundColor:C.bg}]}>
      <SafeAreaView edges={["top"]}>
        <View style={s.header}>
          <View>
            <Text style={[s.title,{color:C.text}]}>My Complaints</Text>
            <Text style={[s.sub,{color:C.sub}]}>{tickets.length} total · {tickets.filter((t:any)=>t.status==="open").length} open</Text>
          </View>
          <TouchableOpacity style={s.newBtn} onPress={()=>router.push("/complaint/new")}>
            <Text style={s.newBtnTxt}>+ New</Text>
          </TouchableOpacity>
        </View>

        {/* Filter Pills */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.filterScroll} contentContainerStyle={s.filterRow}>
          {filters.map(f=>(
            <TouchableOpacity key={f} style={[s.pill,{backgroundColor:filter===f?Colors.saffron:(isDark?"#252320":"#F0EDE8"),borderColor:filter===f?Colors.saffron:C.border}]} onPress={()=>setFilter(f)}>
              <Text style={[s.pillTxt,{color:filter===f?"#fff":C.sub}]}>{f==="all"?"All":STATUS_LABELS[f]}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{padding:Spacing.md,paddingBottom:40}}>
        {tickets.length===0 && (
          <View style={s.empty}>
            <Text style={{fontSize:48}}>✅</Text>
            <Text style={[s.emptyTxt,{color:C.sub}]}>No complaints in this category</Text>
          </View>
        )}
        {tickets.map(t=>(
          <TouchableOpacity key={t.id} style={[s.card,{backgroundColor:C.card,borderColor:C.border}]} activeOpacity={0.8} onPress={()=>router.push(`/ticket/${t.id}` as any)}>
            <View style={s.cardTop}>
              <View style={[s.catBadge,{backgroundColor:Colors.saffron+"20"}]}>
                <Text style={{fontSize:18}}>{categoryIcons[t.category]??'📋'}</Text>
              </View>
              <View style={{flex:1,marginLeft:10}}>
                <Text style={[s.cardTitle,{color:C.text}]}>{t.subcategory}</Text>
                <Text style={[s.cardMeta,{color:C.sub}]}>Flat {t.flatNumber} · {timeAgo(t.createdAt)}</Text>
              </View>
              <View style={s.cardRight}>
                <View style={[s.urgencyDot,{backgroundColor:URGENCY_COLORS[t.urgency]}]}/>
                <View style={[s.statusPill,{backgroundColor:STATUS_COLORS[t.status]+"20"}]}>
                  <Text style={[s.statusTxt,{color:STATUS_COLORS[t.status]}]}>{STATUS_LABELS[t.status]}</Text>
                </View>
              </View>
            </View>
            <Text style={[s.cardDesc,{color:C.sub}]} numberOfLines={2}>{t.description}</Text>
            {t.assignedVendor&&(
              <View style={[s.vendorRow,{borderTopColor:C.border}]}>
                <Text style={{fontSize:14}}>🔧</Text>
                <Text style={[s.vendorTxt,{color:C.sub}]}>Assigned to {t.assignedVendor}</Text>
              </View>
            )}
          </TouchableOpacity>
        ))}

        {/* Voice CTA */}
        <TouchableOpacity style={s.voiceCTA} onPress={()=>router.push("/complaint/new")} activeOpacity={0.85}>
          <LinearGradient colors={["#E8581A","#C44A10"]} style={s.voiceCTAInner} start={{x:0,y:0}} end={{x:1,y:0}}>
            <Text style={{fontSize:28}}>🎤</Text>
            <View style={{marginLeft:12,flex:1}}>
              <Text style={s.voiceCTATitle}>Record a Voice Complaint</Text>
              <Text style={s.voiceCTASub}>Speak in Hindi, Marathi, or English</Text>
            </View>
            <Text style={{color:"#fff",fontSize:20}}>→</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root:{flex:1},
  header:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",paddingHorizontal:Spacing.md,paddingTop:Spacing.md,paddingBottom:8},
  title:{fontSize:26,fontFamily:"Inter_700Bold"},
  sub:{fontSize:13,fontFamily:"Inter_400Regular",marginTop:2},
  newBtn:{backgroundColor:Colors.saffron,paddingHorizontal:16,paddingVertical:10,borderRadius:Radius.full},
  newBtnTxt:{color:"#fff",fontFamily:"Inter_600SemiBold",fontSize:13},
  filterScroll:{marginVertical:8},
  filterRow:{paddingHorizontal:Spacing.md,gap:8},
  pill:{paddingHorizontal:14,paddingVertical:7,borderRadius:Radius.full,borderWidth:1},
  pillTxt:{fontSize:12,fontFamily:"Inter_500Medium"},
  empty:{alignItems:"center",paddingVertical:60,gap:12},
  emptyTxt:{fontSize:14,fontFamily:"Inter_400Regular"},
  card:{borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md,marginBottom:10},
  cardTop:{flexDirection:"row",alignItems:"flex-start",marginBottom:8},
  catBadge:{width:44,height:44,borderRadius:Radius.md,alignItems:"center",justifyContent:"center"},
  cardTitle:{fontSize:14,fontFamily:"Inter_600SemiBold"},
  cardMeta:{fontSize:12,fontFamily:"Inter_400Regular",marginTop:2},
  cardRight:{alignItems:"flex-end",gap:6},
  urgencyDot:{width:8,height:8,borderRadius:4},
  statusPill:{paddingHorizontal:8,paddingVertical:3,borderRadius:Radius.full},
  statusTxt:{fontSize:10,fontFamily:"Inter_600SemiBold"},
  cardDesc:{fontSize:12,fontFamily:"Inter_400Regular",lineHeight:18},
  vendorRow:{flexDirection:"row",alignItems:"center",gap:6,marginTop:8,paddingTop:8,borderTopWidth:StyleSheet.hairlineWidth},
  vendorTxt:{fontSize:12,fontFamily:"Inter_400Regular"},
  voiceCTA:{borderRadius:Radius.lg,overflow:"hidden",marginTop:16},
  voiceCTAInner:{flexDirection:"row",alignItems:"center",padding:Spacing.md},
  voiceCTATitle:{color:"#fff",fontSize:15,fontFamily:"Inter_600SemiBold"},
  voiceCTASub:{color:"rgba(255,255,255,0.8)",fontSize:12,fontFamily:"Inter_400Regular",marginTop:2},
});

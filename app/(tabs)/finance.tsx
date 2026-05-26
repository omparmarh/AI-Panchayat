import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, useColorScheme } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, Radius } from "@/lib/theme";
import { useAppStore } from "@/lib/store";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FinanceScreen() {
  const isDark = useColorScheme() === "dark";
  const C = { bg:isDark?Colors.bgDark:Colors.bgLight, card:isDark?Colors.surfaceDark:Colors.surfaceLight, text:isDark?Colors.textPrimaryDark:Colors.textPrimaryLight, sub:isDark?Colors.textSecondaryDark:Colors.textSecondaryLight, border:isDark?Colors.borderDark:Colors.borderLight };
  const user = useAppStore(s => s.user);
  const paid = true;
  const [expanded, setExpanded] = useState(false);
  const f = {
    month: "May", year: 2026, amount: 0, status: "pending",
    paidOn: "", breakdown: [], narration: "Connect Supabase to see your finance data."
  };

  const history = [
    { month:"March 2026", amount:4500, status:"paid" },
    { month:"February 2026", amount:4500, status:"paid" },
    { month:"January 2026", amount:4200, status:"paid" },
    { month:"December 2025", amount:4200, status:"paid" },
  ];

  return (
    <View style={[s.root,{backgroundColor:C.bg}]}>
      <SafeAreaView edges={["top"]}>
        <View style={s.header}>
          <Text style={[s.title,{color:C.text}]}>Finance</Text>
          <Text style={[s.sub,{color:C.sub}]}>Flat B-402 · {f.month} {f.year}</Text>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{padding:Spacing.md,paddingBottom:40}}>
        {/* Main Payment Card */}
        <LinearGradient colors={paid?["#18A86A","#0E7A4C"]:["#E8581A","#C44A10"]} style={s.payCard} start={{x:0,y:0}} end={{x:1,y:1}}>
          <View style={s.payTop}>
            <View>
              <Text style={s.payLabel}>{f.month} {f.year} Maintenance</Text>
              <Text style={s.payAmount}>₹{f.amount.toLocaleString("en-IN")}</Text>
            </View>
            <View style={[s.payBadge,{backgroundColor:"rgba(255,255,255,0.2)"}]}>
              <Text style={s.payBadgeTxt}>{paid?"✓ PAID":"DUE"}</Text>
            </View>
          </View>
          {paid
            ? <Text style={s.payInfo}>Paid on {f.paidOn} · Receipt available</Text>
            : <TouchableOpacity style={s.payBtn}><Text style={s.payBtnTxt}>Pay Now via UPI / Card</Text></TouchableOpacity>
          }
        </LinearGradient>

        {/* AI Finance Narration */}
        <View style={[s.card,{backgroundColor:C.card,borderColor:C.border}]}>
          <View style={s.cardHeader}>
            <Text style={{fontSize:22}}>🧾</Text>
            <View style={{flex:1,marginLeft:10}}>
              <Text style={[s.cardTitle,{color:C.text}]}>Where does your money go?</Text>
              <Text style={[s.cardSub,{color:C.sub}]}>AI-generated breakdown</Text>
            </View>
            <TouchableOpacity onPress={()=>setExpanded(!expanded)}>
              <Text style={{color:Colors.saffron,fontSize:20}}>{expanded?"↑":"↓"}</Text>
            </TouchableOpacity>
          </View>

          {f.breakdown.map((item,i)=>(
            <View key={i}>
              <View style={s.breakRow}>
                <Text style={{fontSize:18,marginRight:8}}>{item.icon}</Text>
                <Text style={[s.breakLabel,{color:C.text}]}>{item.label}</Text>
                <View style={{flex:1,height:4,backgroundColor:isDark?"#2A2820":"#F0EDE8",borderRadius:2,marginHorizontal:12}}>
                  <View style={[s.breakBar,{width:`${(item.amount/f.amount)*100}%`,backgroundColor:Colors.saffron}]}/>
                </View>
                <Text style={[s.breakAmt,{color:C.text}]}>₹{item.amount.toLocaleString("en-IN")}</Text>
              </View>
            </View>
          ))}

          {expanded && (
            <View style={[s.narration,{backgroundColor:isDark?"#252320":"#FFF8F4",borderColor:Colors.saffron+"30"}]}>
              <Text style={{fontSize:16,marginBottom:6}}>📝</Text>
              <Text style={[s.narrationTxt,{color:C.sub}]}>{f.narration}</Text>
            </View>
          )}
        </View>

        {/* Payment History */}
        <Text style={[s.section,{color:C.text}]}>Payment History</Text>
        {history.map((h,i)=>(
          <View key={i} style={[s.histRow,{backgroundColor:C.card,borderColor:C.border}]}>
            <View style={[s.histIcon,{backgroundColor:Colors.success+"20"}]}>
              <Text style={{fontSize:16}}>✓</Text>
            </View>
            <View style={{flex:1,marginLeft:12}}>
              <Text style={[s.histMonth,{color:C.text}]}>{h.month}</Text>
              <Text style={[s.histStatus,{color:Colors.success}]}>Paid</Text>
            </View>
            <View style={{alignItems:"flex-end"}}>
              <Text style={[s.histAmt,{color:C.text}]}>₹{h.amount.toLocaleString("en-IN")}</Text>
              <TouchableOpacity><Text style={{color:Colors.trust,fontSize:11,fontFamily:"Inter_500Medium"}}>Receipt</Text></TouchableOpacity>
            </View>
          </View>
        ))}

        {/* Download GST Invoice */}
        <TouchableOpacity style={[s.downloadBtn,{borderColor:Colors.trust}]}>
          <Text style={{fontSize:18}}>📄</Text>
          <Text style={[s.downloadTxt,{color:Colors.trust}]}>Download GST Invoice — April 2026</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root:{flex:1},
  header:{paddingHorizontal:Spacing.md,paddingTop:Spacing.md,paddingBottom:8},
  title:{fontSize:26,fontFamily:"Inter_700Bold"},
  sub:{fontSize:13,fontFamily:"Inter_400Regular",marginTop:2},
  payCard:{borderRadius:Radius.xl,padding:Spacing.lg,marginBottom:Spacing.md},
  payTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"flex-start",marginBottom:Spacing.md},
  payLabel:{color:"rgba(255,255,255,0.85)",fontSize:13,fontFamily:"Inter_500Medium"},
  payAmount:{color:"#fff",fontSize:36,fontFamily:"Inter_700Bold",marginTop:4},
  payBadge:{paddingHorizontal:12,paddingVertical:6,borderRadius:Radius.full},
  payBadgeTxt:{color:"#fff",fontSize:12,fontFamily:"Inter_700Bold"},
  payInfo:{color:"rgba(255,255,255,0.85)",fontSize:12,fontFamily:"Inter_400Regular"},
  payBtn:{backgroundColor:"rgba(255,255,255,0.25)",borderRadius:Radius.md,paddingVertical:12,alignItems:"center",marginTop:8},
  payBtnTxt:{color:"#fff",fontSize:15,fontFamily:"Inter_600SemiBold"},
  card:{borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md,marginBottom:Spacing.md},
  cardHeader:{flexDirection:"row",alignItems:"center",marginBottom:Spacing.md},
  cardTitle:{fontSize:15,fontFamily:"Inter_600SemiBold"},
  cardSub:{fontSize:12,fontFamily:"Inter_400Regular",marginTop:2},
  breakRow:{flexDirection:"row",alignItems:"center",marginBottom:10},
  breakLabel:{fontSize:13,fontFamily:"Inter_400Regular",width:120},
  breakBar:{height:4,borderRadius:2},
  breakAmt:{fontSize:13,fontFamily:"JetBrainsMono_400Regular",width:70,textAlign:"right"},
  narration:{borderRadius:Radius.md,borderWidth:1,padding:Spacing.md,marginTop:Spacing.sm},
  narrationTxt:{fontSize:13,fontFamily:"Inter_400Regular",lineHeight:20},
  section:{fontSize:17,fontFamily:"Inter_600SemiBold",marginBottom:Spacing.sm,marginTop:Spacing.md},
  histRow:{flexDirection:"row",alignItems:"center",borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md,marginBottom:8},
  histIcon:{width:40,height:40,borderRadius:Radius.md,alignItems:"center",justifyContent:"center"},
  histMonth:{fontSize:14,fontFamily:"Inter_500Medium"},
  histStatus:{fontSize:12,fontFamily:"Inter_400Regular",marginTop:2},
  histAmt:{fontSize:15,fontFamily:"Inter_700Bold"},
  downloadBtn:{flexDirection:"row",alignItems:"center",gap:10,borderRadius:Radius.lg,borderWidth:1.5,padding:Spacing.md,marginTop:Spacing.sm,justifyContent:"center"},
  downloadTxt:{fontSize:13,fontFamily:"Inter_600SemiBold"},
});

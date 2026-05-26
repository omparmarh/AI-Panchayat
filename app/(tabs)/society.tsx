import React from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, useColorScheme } from "react-native";
import { Colors, Spacing, Radius } from "@/lib/theme";
import { SafeAreaView } from "react-native-safe-area-context";

const DIRECTORY = [
  { flat:"A-101", name:"Suresh Patel", role:"Resident" },
  { flat:"A-102", name:"Meena Iyer", role:"Resident" },
  { flat:"B-301", name:"Ramesh Kumar", role:"Chairman" },
  { flat:"B-402", name:"Rajesh Sharma", role:"Secretary" },
  { flat:"C-201", name:"Priya Mehta", role:"Treasurer" },
  { flat:"C-202", name:"Anita Desai", role:"Resident" },
  { flat:"D-501", name:"Vikram Nair", role:"Resident" },
];

const AMENITIES = [
  { name:"Clubhouse", slots:"10 AM–10 PM", icon:"🏛️", available:true },
  { name:"Gym", slots:"6 AM–9 PM", icon:"💪", available:true },
  { name:"Swimming Pool", slots:"7 AM–7 PM", icon:"🏊", available:false },
  { name:"Badminton Court", slots:"6 AM–9 PM", icon:"🏸", available:true },
];

export default function SocietyScreen() {
  const isDark = useColorScheme() === "dark";
  const C = { bg:isDark?Colors.bgDark:Colors.bgLight, card:isDark?Colors.surfaceDark:Colors.surfaceLight, text:isDark?Colors.textPrimaryDark:Colors.textPrimaryLight, sub:isDark?Colors.textSecondaryDark:Colors.textSecondaryLight, border:isDark?Colors.borderDark:Colors.borderLight };

  return (
    <View style={[s.root,{backgroundColor:C.bg}]}>
      <SafeAreaView edges={["top"]}>
        <View style={s.header}>
          <Text style={[s.title,{color:C.text}]}>My Society</Text>
          <Text style={[s.sub,{color:C.sub}]}>Green Valley Residency · 120 units</Text>
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{padding:Spacing.md,paddingBottom:40}}>
        {/* Society Info Card */}
        <View style={[s.infoCard,{backgroundColor:isDark?"#1A1512":"#FFF4ED",borderColor:Colors.saffron+"40"}]}>
          <View style={s.infoRow}>
            {[["🏘️","120","Units"],["👥","98","Residents"],["⚙️","1","Secretary"],["⭐","4.2","Rating"]].map(([e,v,l])=>(
              <View key={l as string} style={s.infoItem}>
                <Text style={{fontSize:20}}>{e}</Text>
                <Text style={[s.infoVal,{color:C.text}]}>{v}</Text>
                <Text style={[s.infoLbl,{color:C.sub}]}>{l}</Text>
              </View>
            ))}
          </View>
          <View style={[s.addressRow,{borderTopColor:Colors.saffron+"20"}]}>
            <Text style={{fontSize:14}}>📍</Text>
            <Text style={[s.address,{color:C.sub}]}>Survey No. 45, Baner Road, Pune 411045, Maharashtra</Text>
          </View>
        </View>

        {/* Amenity Booking */}
        <Text style={[s.section,{color:C.text}]}>Amenities</Text>
        <View style={s.amenityGrid}>
          {AMENITIES.map(a=>(
            <TouchableOpacity key={a.name} style={[s.amenityCard,{backgroundColor:C.card,borderColor:a.available?C.border:"#ff000020"}]} activeOpacity={0.8}>
              <Text style={{fontSize:28,marginBottom:6}}>{a.icon}</Text>
              <Text style={[s.amenityName,{color:C.text}]}>{a.name}</Text>
              <Text style={[s.amenitySlot,{color:C.sub}]}>{a.slots}</Text>
              <View style={[s.amenityBadge,{backgroundColor:a.available?Colors.success+"20":"#ff000015"}]}>
                <Text style={[s.amenityBadgeTxt,{color:a.available?Colors.success:"#E8291A"}]}>{a.available?"Book Now":"Maintenance"}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Gate Pass */}
        <Text style={[s.section,{color:C.text}]}>Visitor Gate Pass</Text>
        <TouchableOpacity style={[s.gateCard,{backgroundColor:C.card,borderColor:C.border}]} activeOpacity={0.85}>
          <View style={s.gateLeft}>
            <Text style={{fontSize:32}}>🚪</Text>
            <View style={{marginLeft:12,flex:1}}>
              <Text style={[s.gateTxt,{color:C.text}]}>Generate Gate Pass</Text>
              <Text style={[s.gateSub,{color:C.sub}]}>For family, friends, or delivery</Text>
            </View>
          </View>
          <View style={[s.gateArrow,{backgroundColor:Colors.saffron}]}>
            <Text style={{color:"#fff",fontSize:18}}>→</Text>
          </View>
        </TouchableOpacity>

        {/* Directory */}
        <Text style={[s.section,{color:C.text}]}>Resident Directory</Text>
        {DIRECTORY.map(d=>(
          <View key={d.flat} style={[s.dirRow,{backgroundColor:C.card,borderColor:C.border}]}>
            <View style={[s.avatar,{backgroundColor:Colors.saffron+"30"}]}>
              <Text style={[s.avatarTxt,{color:Colors.saffron}]}>{d.name[0]}</Text>
            </View>
            <View style={{flex:1,marginLeft:12}}>
              <Text style={[s.dirName,{color:C.text}]}>{d.name}</Text>
              <Text style={[s.dirRole,{color:C.sub}]}>{d.role}</Text>
            </View>
            <View style={[s.flatBadge,{backgroundColor:isDark?"#2A2820":"#F0EDE8"}]}>
              <Text style={[s.flatTxt,{color:C.sub}]}>{d.flat}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root:{flex:1},
  header:{paddingHorizontal:Spacing.md,paddingTop:Spacing.md,paddingBottom:8},
  title:{fontSize:26,fontFamily:"Inter_700Bold"},
  sub:{fontSize:13,fontFamily:"Inter_400Regular",marginTop:2},
  infoCard:{borderRadius:Radius.xl,borderWidth:1,padding:Spacing.md,marginBottom:Spacing.sm},
  infoRow:{flexDirection:"row",justifyContent:"space-around",marginBottom:Spacing.md},
  infoItem:{alignItems:"center",gap:4},
  infoVal:{fontSize:18,fontFamily:"Inter_700Bold"},
  infoLbl:{fontSize:11,fontFamily:"Inter_400Regular"},
  addressRow:{flexDirection:"row",gap:8,alignItems:"flex-start",paddingTop:Spacing.sm,borderTopWidth:1},
  address:{flex:1,fontSize:12,fontFamily:"Inter_400Regular",lineHeight:18},
  section:{fontSize:17,fontFamily:"Inter_600SemiBold",marginBottom:Spacing.sm,marginTop:Spacing.md},
  amenityGrid:{flexDirection:"row",flexWrap:"wrap",gap:Spacing.sm},
  amenityCard:{width:"47%",borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md,alignItems:"center"},
  amenityName:{fontSize:13,fontFamily:"Inter_600SemiBold",marginBottom:2},
  amenitySlot:{fontSize:11,fontFamily:"Inter_400Regular",marginBottom:8},
  amenityBadge:{paddingHorizontal:10,paddingVertical:4,borderRadius:Radius.full},
  amenityBadgeTxt:{fontSize:11,fontFamily:"Inter_600SemiBold"},
  gateCard:{flexDirection:"row",alignItems:"center",borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md,marginBottom:Spacing.sm},
  gateLeft:{flexDirection:"row",alignItems:"center",flex:1},
  gateTxt:{fontSize:15,fontFamily:"Inter_600SemiBold"},
  gateSub:{fontSize:12,fontFamily:"Inter_400Regular",marginTop:2},
  gateArrow:{width:36,height:36,borderRadius:18,alignItems:"center",justifyContent:"center"},
  dirRow:{flexDirection:"row",alignItems:"center",borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md,marginBottom:8},
  avatar:{width:42,height:42,borderRadius:21,alignItems:"center",justifyContent:"center"},
  avatarTxt:{fontSize:16,fontFamily:"Inter_700Bold"},
  dirName:{fontSize:14,fontFamily:"Inter_500Medium"},
  dirRole:{fontSize:12,fontFamily:"Inter_400Regular",marginTop:2},
  flatBadge:{paddingHorizontal:10,paddingVertical:5,borderRadius:Radius.md},
  flatTxt:{fontSize:12,fontFamily:"Inter_600SemiBold"},
});

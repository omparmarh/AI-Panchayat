import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, useColorScheme, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Colors, Spacing, Radius } from "@/lib/theme";
import { useAppStore, MOCK_USER, MOCK_DRAMA_FILTER, MOCK_NOTICES, MOCK_POLLS } from "@/lib/store";

const W = Dimensions.get("window").width;
const timeAgo = (iso: string) => {
  const m = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (m < 60) return `${m}m ago`;
  if (m < 1440) return `${Math.floor(m / 60)}h ago`;
  return `${Math.floor(m / 1440)}d ago`;
};
const greeting = () => { const h = new Date().getHours(); return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening"; };

export default function HomeScreen() {
  const isDark = useColorScheme() === "dark";
  const C = { bg: isDark ? Colors.bgDark : Colors.bgLight, card: isDark ? Colors.surfaceDark : Colors.surfaceLight, text: isDark ? Colors.textPrimaryDark : Colors.textPrimaryLight, sub: isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight, border: isDark ? Colors.borderDark : Colors.borderLight };
  const user = useAppStore((s) => s.user) ?? MOCK_USER;
  const [pollVote, setPollVote] = useState<number | null>(null);
  const poll = MOCK_POLLS[0];
  const isSecretary = user.role === "secretary" || user.role === "chairman";

  return (
    <View style={[s.root, { backgroundColor: C.bg }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <LinearGradient colors={isDark ? ["#1E1C18","#141210"] : ["#FFF8F4","#F8F6F1"]} style={s.header}>
          <View style={s.row}>
            <View>
              <Text style={[s.greet, { color: C.sub }]}>{greeting()},</Text>
              <Text style={[s.name, { color: C.text }]}>{user.name.split(" ")[0]} 👋</Text>
            </View>
            <View style={[s.badge, { backgroundColor: isDark ? "#252320" : "#F0EDE8", borderColor: C.border }]}>
              <Text style={{ fontSize: 13 }}>🏘️</Text>
              <Text style={[s.badgeTxt, { color: C.sub }]} numberOfLines={1}>{user.societyName}</Text>
            </View>
          </View>
          <View style={s.statRow}>
            {[["Open Tickets","4",Colors.warning],["Paid","₹4,500",Colors.success],["Notices","2",Colors.trust]].map(([l,v,c])=>(
              <View key={l as string} style={[s.stat, { backgroundColor: C.card, borderColor: C.border }]}>
                <Text style={[s.statVal, { color: c as string }]}>{v}</Text>
                <Text style={[s.statLbl, { color: C.sub }]}>{l}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        <View style={s.body}>
          {/* Drama Filter */}
          {isSecretary && (
            <View style={[s.dramaCard, { borderColor: Colors.saffron+"40", backgroundColor: isDark?"#1A1512":"#FFF4ED" }]}>
              <LinearGradient colors={["#E8581A","#C44A10"]} style={s.dramaTop} start={{x:0,y:0}} end={{x:1,y:0}}>
                <View style={s.row}>
                  <Text style={{fontSize:26}}>🧠</Text>
                  <View style={{marginLeft:10}}>
                    <Text style={s.dramaTitle}>AI Morning Briefing</Text>
                    <Text style={s.dramaSub}>{MOCK_DRAMA_FILTER.messages_processed} messages processed</Text>
                  </View>
                </View>
                <View style={s.liveBadge}><View style={s.liveDot}/><Text style={s.liveTxt}>LIVE</Text></View>
              </LinearGradient>
              <View style={[s.urgentRow,{backgroundColor:"rgba(232,88,26,0.1)"}]}>
                <Text style={{color:isDark?"#FFB0A0":"#C44A10",fontSize:12,fontFamily:"Inter_500Medium"}}>{MOCK_DRAMA_FILTER.urgent[0]}</Text>
              </View>
              {MOCK_DRAMA_FILTER.briefing.slice(0,3).map((b,i)=>(
                <View key={i} style={s.briefRow}>
                  <Text style={[s.briefNum,{color:Colors.saffron}]}>{i+1}</Text>
                  <Text style={[s.briefTxt,{color:C.text}]}>{b}</Text>
                </View>
              ))}
              <View style={s.dramaFoot}>
                <TouchableOpacity style={[s.outlineBtn,{borderColor:Colors.saffron}]} onPress={()=>router.push("/(tabs)/secretary")}>
                  <Text style={[s.outlineTxt,{color:Colors.saffron}]}>View All</Text>
                </TouchableOpacity>
                <TouchableOpacity style={s.fillBtn}>
                  <Text style={s.fillTxt}>Create Tickets →</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* Quick Actions */}
          <Text style={[s.section, { color: C.text }]}>Quick Actions</Text>
          <View style={s.qaGrid}>
            {[
              {e:"💰",l:"Pay\nMaintenance",c:Colors.success,bg:"#EBF9F3",r:"/(tabs)/finance"},
              {e:"🎤",l:"File\nComplaint",c:Colors.saffron,bg:"#FEF0E8",r:"/complaint/new"},
              {e:"⚖️",l:"Bylaw\nBot",c:Colors.trust,bg:"#EBF1FE",r:"/bylaw-bot"},
              {e:"🚪",l:"Gate\nPass",c:"#9B59B6",bg:"#F5EEF8",r:"/(tabs)/society"},
            ].map((a)=>(
              <TouchableOpacity key={a.l} style={[s.qa,{backgroundColor:isDark?Colors.surfaceDark:a.bg,borderColor:C.border}]} onPress={()=>router.push(a.r as any)} activeOpacity={0.75}>
                <View style={[s.qaIcon,{backgroundColor:a.c+"25"}]}><Text style={{fontSize:22}}>{a.e}</Text></View>
                <Text style={[s.qaLbl,{color:C.text}]}>{a.l}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Poll */}
          <Text style={[s.section,{color:C.text}]}>Active Poll</Text>
          <View style={[s.card,{backgroundColor:C.card,borderColor:C.border}]}>
            <View style={[s.row,{marginBottom:12}]}>
              <Text style={{fontSize:22,marginRight:10}}>🗳️</Text>
              <View style={{flex:1}}>
                <Text style={[s.pollQ,{color:C.text}]}>{poll.question}</Text>
                <Text style={[s.pollMeta,{color:C.sub}]}>{poll.totalVotes} votes · 2 days left</Text>
              </View>
            </View>
            {poll.options.map((opt,i)=>{
              const pct=Math.round((poll.votes[i]/poll.totalVotes)*100);
              const sel=pollVote===i;
              return(
                <TouchableOpacity key={i} style={[s.pollOpt,{borderColor:sel?Colors.trust:C.border}]} onPress={()=>setPollVote(i)}>
                  <View style={[s.pollBar,{width:`${pct}%`,backgroundColor:sel?Colors.trust+"30":Colors.saffron+"20"}]}/>
                  <View style={s.pollInner}>
                    <Text style={[s.pollTxt,{color:sel?Colors.trust:C.text}]}>{opt}</Text>
                    <Text style={[s.pollPct,{color:sel?Colors.trust:C.sub}]}>{pct}%</Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Notices */}
          <Text style={[s.section,{color:C.text}]}>Recent Notices</Text>
          {MOCK_NOTICES.map((n)=>(
            <TouchableOpacity key={n.id} style={[s.notice,{backgroundColor:C.card,borderColor:C.border}]} activeOpacity={0.8}>
              <View style={[s.noticeDot,{backgroundColor:n.isNew?Colors.saffron:"transparent"}]}/>
              <View style={{flex:1}}>
                <View style={[s.row,{marginBottom:4}]}>
                  <Text style={[s.noticeTitle,{color:C.text,flex:1}]} numberOfLines={1}>{n.title}</Text>
                  {n.isNew&&<View style={s.newBadge}><Text style={s.newTxt}>NEW</Text></View>}
                </View>
                <Text style={[s.noticeBody,{color:C.sub}]} numberOfLines={2}>{n.body}</Text>
                <Text style={[s.noticeMeta,{color:C.sub}]}>{timeAgo(n.createdAt)} · {n.createdBy}</Text>
              </View>
            </TouchableOpacity>
          ))}
          <View style={{height:30}}/>
        </View>
      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  root:{flex:1}, scrollContent:{paddingBottom:40},
  header:{paddingTop:60,paddingHorizontal:Spacing.md,paddingBottom:Spacing.lg},
  row:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginBottom:Spacing.md},
  greet:{fontSize:14,fontFamily:"Inter_400Regular"},
  name:{fontSize:26,fontFamily:"Inter_700Bold",marginTop:2},
  badge:{flexDirection:"row",alignItems:"center",gap:6,paddingHorizontal:10,paddingVertical:6,borderRadius:Radius.full,borderWidth:1,maxWidth:160},
  badgeTxt:{fontSize:11,fontFamily:"Inter_500Medium",flexShrink:1},
  statRow:{flexDirection:"row",gap:Spacing.sm},
  stat:{flex:1,borderRadius:Radius.md,padding:Spacing.sm,borderWidth:1,alignItems:"center"},
  statVal:{fontSize:15,fontFamily:"Inter_700Bold"},
  statLbl:{fontSize:9,fontFamily:"Inter_500Medium",marginTop:2,textAlign:"center"},
  body:{paddingHorizontal:Spacing.md,paddingTop:Spacing.md},
  section:{fontSize:17,fontFamily:"Inter_600SemiBold",marginBottom:Spacing.sm,marginTop:Spacing.md},
  // Drama
  dramaCard:{borderRadius:Radius.lg,overflow:"hidden",borderWidth:1,marginBottom:4},
  dramaTop:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",padding:Spacing.md},
  dramaTitle:{color:"#fff",fontSize:15,fontFamily:"Inter_600SemiBold"},
  dramaSub:{color:"rgba(255,255,255,0.75)",fontSize:11,fontFamily:"Inter_400Regular"},
  liveBadge:{flexDirection:"row",alignItems:"center",gap:4,backgroundColor:"rgba(255,255,255,0.2)",paddingHorizontal:8,paddingVertical:4,borderRadius:Radius.full},
  liveDot:{width:6,height:6,borderRadius:3,backgroundColor:"#fff"},
  liveTxt:{color:"#fff",fontSize:10,fontFamily:"Inter_700Bold"},
  urgentRow:{margin:Spacing.md,borderRadius:Radius.sm,padding:Spacing.sm,marginBottom:0},
  briefRow:{flexDirection:"row",gap:10,paddingHorizontal:Spacing.md,paddingVertical:8},
  briefNum:{fontSize:14,fontFamily:"Inter_700Bold",width:18},
  briefTxt:{flex:1,fontSize:13,fontFamily:"Inter_400Regular",lineHeight:18},
  dramaFoot:{flexDirection:"row",gap:Spacing.sm,padding:Spacing.md},
  outlineBtn:{flex:1,borderRadius:Radius.md,borderWidth:1.5,paddingVertical:10,alignItems:"center"},
  outlineTxt:{fontSize:13,fontFamily:"Inter_600SemiBold"},
  fillBtn:{flex:1,borderRadius:Radius.md,backgroundColor:Colors.saffron,paddingVertical:10,alignItems:"center"},
  fillTxt:{fontSize:13,fontFamily:"Inter_600SemiBold",color:"#fff"},
  // Quick actions
  qaGrid:{flexDirection:"row",flexWrap:"wrap",gap:Spacing.sm},
  qa:{width:(W-Spacing.md*2-Spacing.sm)/2,borderRadius:Radius.lg,padding:Spacing.md,borderWidth:1,flexDirection:"row",alignItems:"center",gap:10},
  qaIcon:{width:44,height:44,borderRadius:Radius.md,alignItems:"center",justifyContent:"center"},
  qaLbl:{fontSize:13,fontFamily:"Inter_600SemiBold",flex:1},
  // Poll
  card:{borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md},
  pollQ:{fontSize:14,fontFamily:"Inter_600SemiBold",lineHeight:20},
  pollMeta:{fontSize:11,fontFamily:"Inter_400Regular",marginTop:4},
  pollOpt:{borderRadius:Radius.sm,borderWidth:1.5,marginBottom:8,overflow:"hidden"},
  pollBar:{position:"absolute",top:0,left:0,bottom:0},
  pollInner:{flexDirection:"row",justifyContent:"space-between",padding:10},
  pollTxt:{fontSize:13,fontFamily:"Inter_500Medium"},
  pollPct:{fontSize:13,fontFamily:"Inter_700Bold"},
  // Notices
  notice:{borderRadius:Radius.lg,borderWidth:1,padding:Spacing.md,marginBottom:8,flexDirection:"row",gap:10},
  noticeDot:{width:8,height:8,borderRadius:4,marginTop:5},
  noticeTitle:{fontSize:14,fontFamily:"Inter_600SemiBold"},
  noticeBody:{fontSize:12,fontFamily:"Inter_400Regular",lineHeight:18},
  noticeMeta:{fontSize:11,fontFamily:"Inter_400Regular",marginTop:6},
  newBadge:{backgroundColor:Colors.saffron,paddingHorizontal:6,paddingVertical:2,borderRadius:Radius.full},
  newTxt:{fontSize:9,color:"#fff",fontFamily:"Inter_700Bold"},
});

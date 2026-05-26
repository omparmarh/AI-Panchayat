import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, useColorScheme, TextInput, ActivityIndicator, Image, KeyboardAvoidingView, Platform, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors, Spacing, Radius } from "@/lib/theme";
import { useAppStore } from "@/lib/store";
import { supabase } from "@/lib/supabase";

export default function FeedScreen() {
  const isDark = useColorScheme() === "dark";
  const { user } = useAppStore();
  const C = {
    bg: isDark ? Colors.bgDark : Colors.bgLight,
    surface: isDark ? Colors.surfaceDark : Colors.surfaceLight,
    text: isDark ? Colors.textPrimaryDark : Colors.textPrimaryLight,
    sub: isDark ? Colors.textSecondaryDark : Colors.textSecondaryLight,
    border: isDark ? Colors.borderDark : Colors.borderLight,
  };

  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [newPostContent, setNewPostContent] = useState("");
  const [posting, setPosting] = useState(false);

  useEffect(() => {
    fetchPosts();
  }, [user?.societyId]);

  const fetchPosts = async () => {
    if (!user?.societyId) {
      setLoading(false);
      return;
    }
    
    try {
      const { data, error } = await supabase
        .from("posts")
        .select(`
          *,
          author:users(name, role),
          reactions(reaction_type, author_id),
          comments(id, content, created_at, author:users(name))
        `)
        .eq("society_id", user.societyId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (err: any) {
      console.log("Error fetching posts:", err.message);
      // Fallback or silent fail if tables aren't created yet
    } finally {
      setLoading(false);
    }
  };

  const handlePost = async () => {
    if (!newPostContent.trim() || !user) return;
    setPosting(true);
    try {
      const { data, error } = await supabase
        .from("posts")
        .insert({
          society_id: user.societyId,
          author_id: user.id,
          content: newPostContent.trim(),
        })
        .select(`*, author:users(name, role)`)
        .single();

      if (error) throw error;
      
      // Optimistically add to top
      setPosts((prev) => [{ ...data, reactions: [], comments: [] }, ...prev]);
      setNewPostContent("");
    } catch (err: any) {
      Alert.alert("Error", "Could not post right now. Have you created the Supabase tables?");
      console.log(err.message);
    } finally {
      setPosting(false);
    }
  };

  const renderPost = ({ item }: { item: any }) => {
    const likeCount = item.reactions?.length || 0;
    const commentCount = item.comments?.length || 0;

    return (
      <View style={[s.postCard, { backgroundColor: C.surface, borderColor: C.border }]}>
        <View style={s.postHeader}>
          <View style={s.avatar}>
            <Text style={s.avatarTxt}>{item.author?.name?.[0] || "?"}</Text>
          </View>
          <View>
            <Text style={[s.authorName, { color: C.text }]}>{item.author?.name || "Unknown"}</Text>
            <Text style={[s.time, { color: C.sub }]}>
              {new Date(item.created_at).toLocaleDateString()} • {item.author?.role === 'pramukh' ? '⭐ Pramukh' : 'Resident'}
            </Text>
          </View>
        </View>
        <Text style={[s.content, { color: C.text }]}>{item.content}</Text>
        
        {item.image_url && (
          <Image source={{ uri: item.image_url }} style={s.postImage} resizeMode="cover" />
        )}

        <View style={[s.actions, { borderTopColor: C.border }]}>
          <TouchableOpacity style={s.actionBtn}>
            <Text style={s.actionIcon}>👍</Text>
            <Text style={[s.actionTxt, { color: C.sub }]}>{likeCount > 0 ? likeCount : 'Like'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.actionBtn}>
            <Text style={s.actionIcon}>💬</Text>
            <Text style={[s.actionTxt, { color: C.sub }]}>{commentCount > 0 ? commentCount : 'Comment'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[s.root, { backgroundColor: C.bg }]}>
      <View style={[s.header, { borderBottomColor: C.border }]}>
        <Text style={[s.title, { color: C.text }]}>Community Feed</Text>
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : undefined} style={{ flex: 1 }}>
        <FlatList
          data={posts}
          keyExtractor={(item) => item.id}
          renderItem={renderPost}
          contentContainerStyle={s.listContent}
          refreshing={loading}
          onRefresh={fetchPosts}
          ListEmptyComponent={
            <View style={s.empty}>
              {loading ? (
                <ActivityIndicator size="large" color={Colors.saffron} />
              ) : (
                <Text style={[s.emptyTxt, { color: C.sub }]}>
                  {user?.societyId ? "No posts yet. Be the first to post!" : "Join a society to see the feed."}
                </Text>
              )}
            </View>
          }
        />

        {user?.societyId && (
          <View style={[s.composeBox, { backgroundColor: C.surface, borderTopColor: C.border }]}>
            <TextInput
              style={[s.composeInput, { color: C.text, borderColor: C.border, backgroundColor: C.bg }]}
              placeholder="What's on your mind?"
              placeholderTextColor={C.sub}
              value={newPostContent}
              onChangeText={setNewPostContent}
              multiline
            />
            <TouchableOpacity 
              style={[s.postBtn, { backgroundColor: newPostContent.trim() ? Colors.saffron : C.border }]} 
              onPress={handlePost}
              disabled={!newPostContent.trim() || posting}
            >
              {posting ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={s.postBtnTxt}>Post</Text>
              )}
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 },
  header: { padding: Spacing.lg, borderBottomWidth: 1 },
  title: { fontSize: 24, fontFamily: "Inter_700Bold" },
  listContent: { padding: Spacing.md, gap: Spacing.md },
  postCard: { borderWidth: 1, borderRadius: Radius.lg, padding: Spacing.md },
  postHeader: { flexDirection: "row", alignItems: "center", marginBottom: Spacing.sm },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: Colors.saffron, alignItems: "center", justifyContent: "center", marginRight: 12 },
  avatarTxt: { color: "#fff", fontSize: 18, fontFamily: "Inter_600SemiBold" },
  authorName: { fontSize: 16, fontFamily: "Inter_600SemiBold" },
  time: { fontSize: 12, fontFamily: "Inter_400Regular", marginTop: 2 },
  content: { fontSize: 15, fontFamily: "Inter_400Regular", lineHeight: 22, marginBottom: Spacing.md },
  postImage: { width: "100%", height: 200, borderRadius: Radius.md, marginBottom: Spacing.md },
  actions: { flexDirection: "row", borderTopWidth: 1, paddingTop: Spacing.sm },
  actionBtn: { flexDirection: "row", alignItems: "center", marginRight: 24, paddingVertical: 4 },
  actionIcon: { fontSize: 18, marginRight: 6 },
  actionTxt: { fontSize: 14, fontFamily: "Inter_500Medium" },
  composeBox: { flexDirection: "row", alignItems: "flex-end", padding: Spacing.md, borderTopWidth: 1 },
  composeInput: { flex: 1, borderWidth: 1, borderRadius: Radius.md, padding: 12, minHeight: 48, maxHeight: 120, fontFamily: "Inter_400Regular", marginRight: 12 },
  postBtn: { height: 48, paddingHorizontal: 20, borderRadius: Radius.md, alignItems: "center", justifyContent: "center" },
  postBtnTxt: { color: "#fff", fontFamily: "Inter_600SemiBold", fontSize: 14 },
  empty: { padding: 40, alignItems: "center" },
  emptyTxt: { textAlign: "center", fontFamily: "Inter_500Medium", fontSize: 16 },
});

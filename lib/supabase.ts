import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const supabaseUrl = "https://hknjqaxqhhkgwpsnlklh.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhrbmpxYXhxaGhrZ3dwc25sa2xoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkyMDM4MzEsImV4cCI6MjA5NDc3OTgzMX0.dGsvFReX02HfKEom1DaAbGggtJq_Ln2eOKjAVBR-knQ";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

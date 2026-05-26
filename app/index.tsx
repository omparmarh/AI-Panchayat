import { Redirect } from "expo-router";
import { useAppStore } from "@/lib/store";

export default function Index() {
  const { isAuthenticated, isLoading } = useAppStore();

  if (isLoading) {
    return null; // Stay on splash screen until session is restored
  }

  if (!isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  return <Redirect href="/(tabs)" />;
}

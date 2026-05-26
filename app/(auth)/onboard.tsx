import { Redirect } from "expo-router";

// Onboarding is now handled inside the login flow (login.tsx steps 3 & 4)
export default function OnboardScreen() {
  return <Redirect href="/(auth)/login" />;
}

import { SignInCard } from "@/components/auth/SignInCard";

export const metadata = { title: "Sign in · Creators.app" };

export default function LoginPage() {
  return <SignInCard mode="email" />;
}

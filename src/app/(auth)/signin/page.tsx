import SignInScreen from "@/features/auth/screens/SignIn.Screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | Zova Store",
  description:
    "Sign in to your Zova Store account to access your profile, manage your orders, track purchases, and enjoy a seamless shopping experience.",
};

export default function SignInPage() {
  return (
    <>
      <SignInScreen />
    </>
  );
}

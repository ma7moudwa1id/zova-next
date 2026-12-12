import SignUpScreen from "@/features/auth/screens/SignUp.Screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Create Account | Zova Store",
  description:
    "Create your Zova Store account to enjoy a seamless shopping experience, manage your orders, track purchases, and explore our latest products and collections.",
};
export default function SignUpPage() {
  return (
    <>
      <SignUpScreen />
    </>
  );
}

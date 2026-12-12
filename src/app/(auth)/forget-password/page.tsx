import { Metadata } from "next";
import ForgetPasswordScreen from "@/features/auth/screens/ForgetPassword.Screen";

export const metadata: Metadata = {
  title: "Forgot Password | Zova Store",
  description:
    "Forgot your Zova Store password? Enter your email address to receive a password reset link and securely regain access to your account.",
};
export default function ForgetPasswordPage() {
  return (
    <>
      <ForgetPasswordScreen />
    </>
  );
}

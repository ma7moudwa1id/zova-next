import ResetPasswordScreen from "@/features/auth/screens/ResetPassword.Screen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password | Zova Store",
  description:
    "Reset your Zova Store account password securely to regain access to your account, manage your orders, and continue enjoying a seamless shopping experience.",
};
export default function ResetPassword() {
  return (
    <>
      <ResetPasswordScreen/>
    </>
  );
}

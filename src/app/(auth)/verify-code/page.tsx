import VerifyResetCodeScreen from "@/features/auth/screens/VirifyResetCode.Screen";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Verify Code | Zova Store",
  description: "Verify your Email Code.",
};
export default function VerifyResetCodePage() {
  return (
    <>
      <VerifyResetCodeScreen />
    </>
  );
}

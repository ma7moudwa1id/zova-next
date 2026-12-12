import { Metadata } from "next";
import PrivacyPolicyContent from "./PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | Zova Store",
  description:
    "Learn how Zova Store handles your personal information when you browse and shop with us.",
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}

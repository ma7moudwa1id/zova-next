import { Metadata } from "next";
import TermsContent from "./TermsContent";

export const metadata: Metadata = {
  title: "Terms and Conditions | Zova Store",
  description:
    "Read the terms and conditions for using the Zova Store website and services.",
};

export default function TermsPage() {
  return <TermsContent />;
}

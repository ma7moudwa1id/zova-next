import UserProfileScreen from "@/features/userProfile/screens/UserProfileScreen";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Profile | Zova Store",
  description:
    "View and manage your Zova Store profile and account information.",
};

export default function ProfilePage() {
  return (
    <>
      <UserProfileScreen/>
    </>
  );
}

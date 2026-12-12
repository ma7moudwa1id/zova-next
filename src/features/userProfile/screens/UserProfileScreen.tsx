import Link from "next/link";
import ProfileHeader from "../components/ProfileHeader";
import PersonalData from "../components/PersonalData";
import { useSelector } from "react-redux";
import { AppState } from "@/app/store/store";



export default function UserProfileScreen() {
    
  return (
    <main className="min-h-screen bg-violet-50/60">
      <div className="container px-4 py-6 sm:py-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-sm text-gray-500"
        >
          <Link href="/" className="transition-colors hover:text-violet-600">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-gray-900">My Profile</span>
        </nav>

        <ProfileHeader />

        <PersonalData/>
      </div>
    </main>
  );
}

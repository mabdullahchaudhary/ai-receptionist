import { useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";
import { CircleNotch } from "@phosphor-icons/react";

export default function RequireAdmin({ children }) {
    const { isLoaded, isSignedIn, user } = useUser();

    // 🚀 APNI ADMIN EMAIL YAHAN LIKHEIN
    const ADMIN_EMAIL = "waleedahmad63300@gmail.com";

    if (!isLoaded) return <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]"><CircleNotch size={32} className="animate-spin text-zinc-300" /></div>;

    if (!isSignedIn) return <Navigate to="/sign-in" replace />;

    const userEmail = user?.primaryEmailAddress?.emailAddress;

    // Agar email match nahi hui, toh aam dashboard par bhej do
    if (userEmail !== ADMIN_EMAIL) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}
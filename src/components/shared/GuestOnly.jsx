import { useAuth } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';
import { MagicWand } from '@phosphor-icons/react';

export default function GuestOnly({ children }) {
    const { isLoaded, isSignedIn } = useAuth();

    if (!isLoaded) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                <MagicWand size={32} className="animate-spin text-[#B026FF]" />
            </div>
        );
    }

    if (isSignedIn) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}
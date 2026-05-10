import { useAuth } from '@clerk/clerk-react';
import { Navigate, useLocation } from 'react-router-dom';
import { MagicWand } from '@phosphor-icons/react';

export default function RequireAuth({ children }) {
    const { isLoaded, isSignedIn } = useAuth();
    const location = useLocation();

    if (!isLoaded) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center text-white">
                <MagicWand size={32} className="animate-spin text-blue-500" />
            </div>
        );
    }

    if (!isSignedIn) {
        return <Navigate to="/sign-in" state={{ from: location }} replace />;
    }

    return children;
}
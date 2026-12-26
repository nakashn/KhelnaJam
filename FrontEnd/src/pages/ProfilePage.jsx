import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AdminProfile from './admin/AdminProfile';
import OwnerProfile from './owner/OwnerProfile';
import PlayerProfile from './player/PlayerProfile';

export default function ProfilePage() {
    const { user } = useAuth();

    if (user?.role === 'ADMIN') return <AdminProfile />;
    if (user?.role === 'OWNER') return <OwnerProfile />;
    if (user?.role === 'PLAYER') return <PlayerProfile />;
    return <Navigate to="/" replace />;
}

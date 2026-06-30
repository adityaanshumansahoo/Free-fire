import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layouts
import AuthLayout from '../layouts/AuthLayout';
import UserLayout from '../layouts/UserLayout';
import AdminLayout from '../layouts/AdminLayout';

// Pages
import Login from '../pages/Login';
import Register from '../pages/Register';
import NotFound from '../pages/NotFound';

// User pages
import Home from '../pages/user/Home';
import CreateSquad from '../pages/user/CreateSquad';
import MySquads from '../pages/user/MySquads';
import Tournaments from '../pages/user/Tournaments';
import TournamentDetails from '../pages/user/TournamentDetails';
import Payment from '../pages/user/Payment';
import RegisteredMatches from '../pages/user/RegisteredMatches';
import Results from '../pages/user/Results';
import Notifications from '../pages/user/Notifications';
import Help from '../pages/user/Help';

// Admin pages
import Dashboard from '../pages/admin/Dashboard';
import UserManagement from '../pages/admin/UserManagement';
import TournamentManagement from '../pages/admin/TournamentManagement';
import PaymentManagement from '../pages/admin/PaymentManagement';
import SquadManagement from '../pages/admin/SquadManagement';
import ResultsManagement from '../pages/admin/ResultsManagement';
import RoomManagement from '../pages/admin/RoomManagement';
import RuleManagement from '../pages/admin/RuleManagement';
import BannerManagement from '../pages/admin/BannerManagement';
import NotificationManagement from '../pages/admin/NotificationManagement';
import Settings from '../pages/admin/Settings';

import Loader from '../components/Loader';

// Protected Route Component for standard authenticated players
export const PlayerProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader fullScreen={true} />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.suspended) {
    return (
      <div className="min-h-screen bg-gaming-black flex flex-col items-center justify-center p-6 text-center text-xs">
        <div className="h-16 w-16 bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center mb-4">
          ⚠️
        </div>
        <h3 className="text-sm font-bold text-white uppercase">Profile Suspended</h3>
        <p className="text-gaming-gray max-w-xs mt-1 leading-relaxed">
          Your player account is suspended due to matchmaking violations. Contact hotline support to appeal.
        </p>
        <button
          onClick={() => {
            localStorage.removeItem('ffa_user_session');
            window.location.href = '/login';
          }}
          className="mt-6 font-bold text-gaming-neonPurple uppercase hover:underline"
        >
          Logout & Return to Login
        </button>
      </div>
    );
  }

  return <Outlet />;
};

// Protected Route Component for platform administrators
export const AdminProtectedRoute = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader fullScreen={true} />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== 'admin') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

// Main Router Definition
export const routesConfig = [
  // Auth Public Routes
  {
    path: '/',
    element: <PlayerProtectedRoute />,
    children: [
      {
        path: '/',
        element: <UserLayout />,
        children: [
          { index: true, element: <Home /> },
          { path: 'create-squad', element: <CreateSquad /> },
          { path: 'my-squads', element: <MySquads /> },
          { path: 'tournaments', element: <Tournaments /> },
          { path: 'tournaments/:id', element: <TournamentDetails /> },
          { path: 'payment/:tournamentId/:squadId', element: <Payment /> },
          { path: 'registered-matches', element: <RegisteredMatches /> },
          { path: 'results', element: <Results /> },
          { path: 'notifications', element: <Notifications /> },
          { path: 'help', element: <Help /> }
        ]
      }
    ]
  },
  // Admin Routes
  {
    path: '/admin',
    element: <AdminProtectedRoute />,
    children: [
      {
        path: '/admin',
        element: <AdminLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'users', element: <UserManagement /> },
          { path: 'tournaments', element: <TournamentManagement /> },
          { path: 'payments', element: <PaymentManagement /> },
          { path: 'squads', element: <SquadManagement /> },
          { path: 'results', element: <ResultsManagement /> },
          { path: 'rooms', element: <RoomManagement /> },
          { path: 'rules', element: <RuleManagement /> },
          { path: 'banners', element: <BannerManagement /> },
          { path: 'notifications', element: <NotificationManagement /> },
          { path: 'settings', element: <Settings /> }
        ]
      }
    ]
  },
  // Public auth pages (login / register)
  {
    path: '/login',
    element: <AuthLayout><Login /></AuthLayout>
  },
  {
    path: '/register',
    element: <AuthLayout><Register /></AuthLayout>
  },
  // Catch all (404)
  {
    path: '*',
    element: <NotFound />
  }
];

export default routesConfig;

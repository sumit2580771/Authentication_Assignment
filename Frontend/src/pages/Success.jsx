import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Success = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="card w-full max-w-lg text-center">
                {/* Success Icon */}
                <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-teal-600 to-teal-400 mb-4 animate-pulse">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>

                {/* Welcome Message */}
                <h1 className="text-4xl font-bold text-slate-100 mb-2">
                    Welcome, {user?.name}!
                </h1>
                <p className="text-xl text-teal-400 font-medium mb-4">
                    Login Successful
                </p>

                {/* Success Description */}
                <div className="bg-teal-500/10 border border-teal-500/30 rounded-xl p-6 mb-8">
                    <div className="flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-teal-400 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-teal-300 font-semibold">JWT Authentication Active</span>
                    </div>

                </div>

                {/* User Info Card */}
                <div className="bg-slate-700/50 rounded-xl p-6 mb-8">
                    <h3 className="text-lg font-semibold text-slate-200 mb-4">Account Details</h3>
                    <div className="space-y-3 text-left">
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Name:</span>
                            <span className="text-slate-200 font-medium">{user?.name}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Email:</span>
                            <span className="text-slate-200 font-medium">{user?.email}</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-slate-400">Status:</span>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-teal-500/20 text-teal-400">
                                <span className="w-2 h-2 bg-teal-400 rounded-full mr-2 animate-pulse"></span>
                                Active
                            </span>
                        </div>
                    </div>
                </div>

                {/* Logout Button */}
                <button
                    onClick={handleLogout}
                    className="w-full py-3 px-4 bg-slate-700 border border-slate-600 text-slate-200 font-semibold rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all duration-200"
                >
                    <span className="flex items-center justify-center">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        Sign Out
                    </span>
                </button>
            </div>
        </div>
    );
};

export default Success;

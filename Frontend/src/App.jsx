import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Success from './pages/Success';
import ProtectedRoute from './components/ProtectedRoute';
import { useAuth } from './context/AuthContext';

function App() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-teal-500"></div>
            </div>
        );
    }

    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to={isAuthenticated ? "/success" : "/login"} replace />}
            />
            <Route
                path="/login"
                element={isAuthenticated ? <Navigate to="/success" replace /> : <Login />}
            />
            <Route
                path="/signup"
                element={isAuthenticated ? <Navigate to="/success" replace /> : <Signup />}
            />
            <Route
                path="/success"
                element={
                    <ProtectedRoute>
                        <Success />
                    </ProtectedRoute>
                }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;

import ProtectedComponent from './components/ProtectedComponent';
import withAuthProtection from './components/withAuthProtection';
import { useAuth } from './context/AuthContext';

const ProtectedWithAuth = withAuthProtection(ProtectedComponent);

function App() {
  const { isAuthenticated, login, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">Auth Protected Page (HOC)</h1>

      <div className="space-x-4 mb-6">
        {!isAuthenticated ? (
          <button
            onClick={login}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Log In
          </button>
        ) : (
          <button
            onClick={logout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Log Out
          </button>
        )}
      </div>

      <ProtectedWithAuth />
    </div>
  );
}

export default App;

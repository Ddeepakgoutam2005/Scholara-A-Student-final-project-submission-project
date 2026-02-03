import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-600 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold tracking-wide">Scholara</Link>
        <div className="space-x-6 flex items-center">
          <Link to="/" className="hover:text-blue-200 transition">Home</Link>
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-blue-200 transition">Dashboard</Link>
              <span className="font-semibold bg-blue-700 px-3 py-1 rounded-full text-sm hidden md:inline">
                {user.name} ({user.role})
              </span>
              <button onClick={logout} className="bg-red-500 px-4 py-2 rounded-full hover:bg-red-600 transition text-sm font-bold shadow">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition">Login</Link>
              <Link to="/register" className="bg-white text-blue-600 px-4 py-2 rounded-full font-bold hover:bg-gray-100 transition shadow">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

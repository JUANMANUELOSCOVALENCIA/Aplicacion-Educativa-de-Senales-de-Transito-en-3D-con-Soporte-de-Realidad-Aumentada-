import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaBook, FaCamera, FaInfoCircle } from 'react-icons/fa';

function Navbar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-white/95 backdrop-blur-sm shadow-lg border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-14">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-base">
                            <span className="text-white font-bold text-sm">SB</span>
                        </div>
                        <span className="font-bold text-gray-800 text-lg hidden sm:block">
              Señales Bolivia
            </span>
                    </Link>

                    {/* Menu */}
                    <div className="flex items-center space-x-1">
                        <NavLink to="/" icon={FaHome} label="Inicio" isActive={isActive('/')} />
                        <NavLink to="/catalog" icon={FaBook} label="Catálogo" isActive={isActive('/catalog')} />
                        <NavLink to="/ar" icon={FaCamera} label="AR" isActive={isActive('/ar')} />
                    </div>
                </div>
            </div>
        </nav>
    );
}

function NavLink({ to, icon: Icon, label, isActive }) {
    return (
        <Link
            to={to}
            className={`
        flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium
        transition-base relative group
        ${isActive
                ? 'bg-blue-50 text-blue-600'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }
      `}
        >
            <Icon className="text-base" />
            <span className="hidden sm:block">{label}</span>
            {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
            )}
        </Link>
    );
}

export default Navbar;
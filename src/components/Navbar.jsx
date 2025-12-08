import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaBook, FaCamera } from 'react-icons/fa';

function Navbar() {
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="bg-slate-900 backdrop-blur-sm shadow-lg border-b border-slate-700">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-14">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-all p-1">
                            <img src="/images/logo.png" alt="Logo Universidad" className="w-full h-full object-contain" />
                        </div>
                        <span className="font-bold text-white text-lg hidden sm:block">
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
                transition-all relative group
                ${isActive
                ? 'bg-blue-600 text-white'
                : 'text-gray-300 hover:bg-slate-800 hover:text-white'
            }
            `}
        >
            <Icon className="text-base" />
            <span className="hidden sm:block">{label}</span>
            {isActive && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 rounded-full" />
            )}
        </Link>
    );
}

export default Navbar;
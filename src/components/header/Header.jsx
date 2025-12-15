import { useState } from "react";
import { Link } from "react-router-dom";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import useAuthStore from "../../store/useAuthStore";
import MenuHeader from "../menu-header/MenuHeader";

function Header() {
  const { user, token, logout } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isLoggedIn = !!user || !!token;
  const displayName = user?.name ?? user?.email ?? "Tài khoản";

  const onSignOut = () => {
    logout();
    window.location.replace("/login");
  };

  return (
    <header className="sticky top-0 left-0 w-full bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 py-3">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="font-serif text-3xl font-bold text-emerald-700 tracking-wide flex items-center"
          >
              🐼 PandaEdu
            <span className="ml-1 text-emerald-500 text-lg font-light">竹院</span>
          </Link>
        </div>

        <MenuHeader />

        {/* User Section */}
        <div className="flex items-center gap-4 relative">
          {isLoggedIn ? (
            <div className="flex items-center gap-3 relative">
              {/* Avatar */}
              <button
                className="w-10 h-10 rounded-full border border-emerald-200 bg-emerald-50 shadow-sm overflow-hidden focus:ring-2 focus:ring-emerald-300 transition-all"
                onClick={() => setIsMenuOpen((prev) => !prev)}
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="User Avatar"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-emerald-700 font-semibold">
                    {displayName[0].toUpperCase()}
                  </div>
                )}
              </button>

              {/* Dropdown */}
              {isMenuOpen && (
                <div className="absolute top-12 right-0 bg-white text-emerald-900 shadow-lg rounded-xl w-52 py-2 border border-emerald-100 animate-[fadeIn_0.2s_ease-in]">
                  <Link
                    to="/profile"
                    className="flex items-center gap-2 px-4 py-2 hover:bg-emerald-50 text-sm rounded-md"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <PersonIcon fontSize="small" className="text-emerald-600" />
                    Thông tin cá nhân
                  </Link>
                  <button
                    onClick={onSignOut}
                    className="flex items-center gap-2 px-4 py-2 hover:bg-emerald-50 text-sm w-full text-left rounded-md"
                  >
                    <LogoutIcon fontSize="small" className="text-emerald-600" />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-emerald-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-emerald-700 transition"
            >
              Đăng nhập
            </Link>
          )}
        </div>
      </div>

      {/* Dải tre dưới header */}
      <div className="h-[3px] w-full bg-gradient-to-r from-emerald-200 via-emerald-400 to-emerald-200" />

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </header>
  );
}

export default Header;

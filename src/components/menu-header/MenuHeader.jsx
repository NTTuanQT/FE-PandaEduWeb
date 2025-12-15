import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import AssignmentIcon from "@mui/icons-material/Assignment";
import EventIcon from "@mui/icons-material/Event";
import HomeIcon from "@mui/icons-material/Home";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SchoolIcon from "@mui/icons-material/School";
import { NavLink, useLocation } from "react-router-dom";
import useAuthStore from "../../store/useAuthStore";

function MenuHeader() {
  const location = useLocation();
  const { user } = useAuthStore();

  // Tránh trùng tên với NavLink's isActive
  const isRouteActive = (path) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const menuItems = [
    { label: "Trang chủ", path: "/", icon: <HomeIcon fontSize="medium" /> },
    {
      label: "Quản lý khóa học",
      path: "/teacher",
      role: "teacher",
      icon: <MenuBookIcon fontSize="medium" />,
    },
    {
      label: "Quản lý tài liệu",
      path: "/manage-document",
      role: "teacher",
      icon: <LibraryBooksIcon fontSize="medium" />,
    },
    // {
    //   label: "Khóa học của tôi",
    //   path: "/courses",
    //   role: "student",
    //   icon: <AssignmentIcon fontSize="medium" />,
    // },
    {
      label: "Luyện tập",
      path: "/practice",
      role: "student",
      icon: <SchoolIcon fontSize="medium" />,
    },
    {
      label: "Sự kiện",
      path: "/event",
      role: "student",
      icon: <EventIcon fontSize="medium" />,
    },
    {
      label: "Admin",
      path: "/admin",
      role: "admin",
      icon: <AdminPanelSettingsIcon fontSize="medium" />,
    },
  ];

  const VISIBLE_ROLE = user?.role;

  return (
    <nav className="hidden md:flex items-center space-x-6 text-[15px] font-semibold select-none">
      {menuItems
        .filter((item) => !item.role || VISIBLE_ROLE === item.role)
        .map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              [
                "flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-200",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400",
                isActive
                  ? "text-emerald-700 bg-emerald-50 underline underline-offset-8 decoration-2 shadow-sm"
                  : "text-emerald-800 hover:text-emerald-600 hover:bg-emerald-50",
              ].join(" ")
            }
            aria-current={isRouteActive(item.path) ? "page" : undefined}
            title={item.label}
          >
            <span className="text-emerald-600">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
    </nav>
  );
}

export default MenuHeader;

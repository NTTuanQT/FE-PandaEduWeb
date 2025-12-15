import { zodResolver } from "@hookform/resolvers/zod";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import * as z from "zod";
import useAuthStore from "../../store/useAuthStore";
import axiosInstance from "../../network/httpRequest";

/* =============== Validation =============== */
const loginSchema = z.object({
  email: z.string().trim().min(4, "Email không hợp lệ.").email("Email không hợp lệ."),
  password: z.string().trim().min(4, "Mật khẩu không hợp lệ."),
});

/* =============== Panda & Decor SVG =============== */
function PandaSVG({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* mặt */}
      <circle cx="100" cy="105" r="60" fill="#fff" stroke="#0f172a" strokeWidth="4" />
      {/* tai */}
      <circle cx="65" cy="55" r="18" fill="#0f172a" />
      <circle cx="135" cy="55" r="18" fill="#0f172a" />
      {/* mắt */}
      <ellipse cx="75" cy="100" rx="18" ry="14" fill="#0f172a" />
      <ellipse cx="125" cy="100" rx="18" ry="14" fill="#0f172a" />
      <circle cx="75" cy="100" r="6" fill="#fff" />
      <circle cx="125" cy="100" r="6" fill="#fff" />
      {/* mũi + miệng */}
      <ellipse cx="100" cy="122" rx="7" ry="5" fill="#0f172a" />
      <path d="M95 130 Q100 136 105 130" stroke="#0f172a" strokeWidth="3" fill="none" />
      {/* vòng cổ xanh */}
      <path d="M50 150 Q100 168 150 150" stroke="#059669" strokeWidth="8" fill="none" />
    </svg>
  );
}

function Lantern({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 60 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="10" y="20" width="40" height="60" rx="20" fill="#facc15" stroke="#b45309" />
      <line x1="30" y1="0" x2="30" y2="20" stroke="#b45309" strokeWidth="4" />
      <line x1="30" y1="80" x2="30" y2="100" stroke="#b45309" strokeWidth="3" />
      <circle cx="30" cy="10" r="3" fill="#fde68a" />
      <rect x="20" y="35" width="20" height="4" rx="2" fill="#fde68a" />
      <rect x="20" y="49" width="20" height="4" rx="2" fill="#fde68a" />
      <rect x="20" y="63" width="20" height="4" rx="2" fill="#fde68a" />
    </svg>
  );
}

function Bamboo({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 200 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* thân tre */}
      <rect x="92" y="0" width="16" height="360" rx="8" fill="#065f46" opacity="0.35" />
      {/* đốt tre */}
      {[40, 100, 160, 220, 280, 340].map((y) => (
        <rect key={y} x="88" y={y} width="24" height="6" rx="3" fill="#10b981" opacity="0.5" />
      ))}
      {/* lá */}
      <path d="M100 60 C60 40, 40 30, 30 20" stroke="#10b981" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M108 120 C150 100, 170 90, 180 80" stroke="#34d399" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M96 200 C60 180, 40 175, 30 168" stroke="#10b981" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M110 260 C150 245, 168 238, 182 230" stroke="#34d399" strokeWidth="5" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* =============== Component =============== */
const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) });

  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);

  const authenticate = async (data) => {
    try {
      const res = await axiosInstance.post("/auth/login", {
        email: data.email,
        password: data.password,
      });
      const ok = res.status === 200;
      const token =
        res.data?.access_token ??
        res.data?.token ??
        res.data?.data?.token ??
        res.data?.data?.access_token;
      const user = res.data?.user ?? res.data?.data?.user;
      if (!ok || !token || !user) throw new Error("Invalid login response");

      login(user, token);

      switch (user.role) {
        case "admin":
          navigate("/admin");
          break;
        case "teacher":
          navigate("/teacher");
          break;
        default:
          navigate("/");
      }
      setLoginError("");
    } catch (error) {
      console.error("Login failed:", error?.response?.data || error.message);
      const msg =
        error?.response?.data?.message ||
        "Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin đăng nhập.";
      setLoginError(msg);
    }
  };

  const onSubmit = async (data) => {
    await authenticate(data);
  };

  return (
    <div className="relative min-h-screen bg-green-50 overflow-hidden">
      {/* Mist + gradients (Zen) */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-10 -left-16 w-96 h-96 rounded-full bg-gradient-to-br from-white/80 to-emerald-100 blur-2xl" />
        <div className="absolute top-32 -right-20 w-[28rem] h-[28rem] rounded-full bg-gradient-to-br from-emerald-100 to-white/70 blur-[90px]" />
        {/* dải tre hai bên */}
        <div className="absolute inset-y-0 left-0 w-2 bg-emerald-900/20" />
        <div className="absolute inset-y-0 left-5 w-1 bg-emerald-900/10" />
        <div className="absolute inset-y-0 right-2 w-2 bg-emerald-900/20" />
      </div>

      {/* Đèn lồng vàng nhạt */}
      <Lantern className="absolute left-8 top-6 h-28 opacity-80 animate-[float_3s_ease-in-out_infinite]" />
      <Lantern className="absolute right-8 top-10 h-24 opacity-70 animate-[float_3s_1s_ease-in-out_infinite]" />

      {/* Cụm tre */}
      <Bamboo className="absolute left-0 bottom-0 h-72 opacity-60" />
      <Bamboo className="absolute right-0 bottom-0 h-80 opacity-60 scale-x-[-1]" />

      <div className="relative z-10 flex flex-col md:flex-row items-stretch max-w-6xl mx-auto px-6 py-10 md:py-16">
        {/* Left: Brand / Panda (xanh tre) */}
        <div className="md:w-1/2 bg-gradient-to-b from-[#065f46] to-[#064e3b] text-white rounded-2xl p-8 md:p-10 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-white text-emerald-700 grid place-items-center text-2xl font-extrabold">
              汉
            </div>
            <div className="text-2xl md:text-3xl font-extrabold tracking-wide">
              PandaEdu 中文
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-xl md:text-2xl font-bold mb-3">Tre rì rào, học an nhiên</h2>
              <p className="text-white/90 leading-relaxed mb-4">
                Học <b>tiếng Trung</b> theo lộ trình HSK1 → HSK6, luyện phát âm chuẩn, từ vựng có ví dụ
                <i> (汉字 / Pinyin / Việt)</i>, cảm hứng như trong vườn tre tĩnh tại.
              </p>
              <ul className="space-y-2 text-white/95">
                <li>• 5,000+ bài học HSK theo chủ đề</li>
                <li>• Phát âm giọng <b>zh-CN</b></li>
                <li>• Trải nghiệm miễn phí <b>7 ngày</b></li>
              </ul>
            </div>

            <div className="flex justify-center">
              <PandaSVG className="w-56 md:w-64 drop-shadow-[0_10px_25px_rgba(0,0,0,0.25)]" />
            </div>
          </div>
        </div>

        {/* Right: Login Card (xanh lá) */}
        <div className="md:w-1/2 mt-8 md:mt-0 md:ml-6 bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-emerald-100">
          <div className="flex items-center justify-between mb-6">
            <div className="text-3xl font-extrabold text-emerald-700 tracking-wide">
              PandaEdu
            </div>
            <span className="text-emerald-700/60 text-sm">Zen Beta</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold mb-2 text-emerald-900">Đăng nhập</h1>
          <p className="text-emerald-900/70 mb-6">
            Mời bạn tiếp tục hành trình chinh phục <b>HSK</b> trong khu vườn tre PandaEdu.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Email */}
            <div className="mb-5">
              <label htmlFor="email" className="block text-emerald-950 mb-1">
                Email hoặc tên đăng nhập
              </label>
              <input
                type="text"
                id="email"
                placeholder="ví dụ: bamboo@pandaedu.cn"
                className="w-full p-3 rounded-lg border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                {...register("email")}
              />
              {errors.email && (
                <div className="text-emerald-700 mt-1 text-sm">{errors.email.message}</div>
              )}
            </div>

            {/* Password */}
            <div className="mb-5">
              <label htmlFor="password" className="block text-emerald-950 mb-1">
                Mật khẩu
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="••••••••"
                  className="w-full p-3 rounded-lg border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  {...register("password")}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-600"
                  onClick={togglePasswordVisibility}
                  aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                >
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </button>
              </div>
              {errors.password && (
                <div className="text-emerald-700 mt-1 text-sm">{errors.password.message}</div>
              )}
            </div>

            <div className="flex items-center justify-between mb-5">

              <span className="text-emerald-900/50 text-sm">Giao diện 中文 sắp có</span>
            </div>

            {loginError && <div className="text-emerald-700 mb-3 text-sm">{loginError}</div>}

            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-3 rounded-lg hover:bg-emerald-700 transition font-semibold"
            >
              Đăng nhập
            </button>
          </form>

       

          <div className="mt-8 flex items-center gap-2 text-xs text-emerald-900/50">
            <span>© {new Date().getFullYear()} PandaEdu</span>
            <span>•</span>
            <span>竹影摇风，学问自来</span>
          </div>
        </div>
      </div>

      {/* animation keyframes */}
      <style>{`
        @keyframes float {
          0% { transform: translateY(0); }
          50% { transform: translateY(6px); }
          100% { transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default Login;

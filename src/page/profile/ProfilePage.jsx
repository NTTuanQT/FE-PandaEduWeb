import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/network/httpRequest";
import { LinearProgress } from "@mui/material";
import { AccountCircle } from "@mui/icons-material";
import Swal from "sweetalert2";
/**
 * PROFILE PAGE – CLEAN VERSION
 * - ❌ Không đổi mật khẩu
 * - ✅ Role-based UI
 * - ✅ Phù hợp HSK / Admin
 */

export default function ProfilePage() {
  const qc = useQueryClient();

  /* ================= FETCH PROFILE ================= */
  const {
    data: profile,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["profile"],
    retry: false,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const res = await axiosInstance.get("/auth/me");
      return res.data.data;
    },
  });

  /* ================= FORM STATE ================= */
  const [form, setForm] = useState({
    name: "",
    phone: "",
    sex: "other",
    date_of_birth: "",
  });

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        phone: profile.phone || "",
        sex: profile.sex || "other",
        date_of_birth: profile.date_of_birth
          ? profile.date_of_birth.slice(0, 10)
          : "",
      });
    }
  }, [profile]);

  /* ================= UPDATE PROFILE ================= */
  const updateProfile = useMutation({
    mutationFn: (payload) =>
      axiosInstance.put("/users/profile", payload), // ✅ FIX URL
    onSuccess: () => {
      qc.invalidateQueries(["profile"]);
  
      Swal.fire({
        icon: "success",
        title: "Lưu thành công",
        text: "Thông tin cá nhân đã được cập nhật",
        timer: 1500,
        showConfirmButton: false,
      });
    },
    onError: (err) => {
      Swal.fire({
        icon: "error",
        title: "Lỗi",
        text:
          err?.response?.data?.message ||
          "Không thể cập nhật thông tin",
      });
    },
  });

  /* ================= ADMIN USERS ================= */
  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    enabled: profile?.role === "admin",
    queryFn: async () => {
      const res = await axiosInstance.get("/user/get-users");
      return res.data.data.users;
    },
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }) =>
      axiosInstance.put(`/user/update-status/${id}`, { status }),
    onSuccess: () => qc.invalidateQueries(["users"]),
  });

  const deleteUser = useMutation({
    mutationFn: (id) => axiosInstance.delete(`/user/delete-user/${id}`),
    onSuccess: () => qc.invalidateQueries(["users"]),
  });
  const handleSave = () => {
    const payload = { ...form };

    // ❗ FIX CHÍNH: không gửi chuỗi rỗng cho Date
    if (!payload.date_of_birth) {
      delete payload.date_of_birth;
    }

    updateProfile.mutate(payload);
  };
  /* ================= LOADING ================= */
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading profile…
      </div>
    );
  }

  /* ================= ERROR ================= */
  if (isError) {
    const status = error?.response?.status;
    
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <p className="text-red-600 font-semibold text-lg">
            {status === 401
              ? "Phiên đăng nhập không hợp lệ"
              : "Không thể tải hồ sơ"}
          </p>
          <p className="text-sm text-gray-500 mt-2">Vui lòng đăng nhập lại</p>
        </div>
      </div>
    );
  }

  if (profile.status !== "active") {
    return (
      <div className="min-h-screen flex items-center justify-center text-center">
        <div>
          <p className="text-yellow-600 font-semibold text-lg">
            Tài khoản chưa được kích hoạt
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Trạng thái: {profile.status}
          </p>
        </div>
      </div>
    );
  }

  const role = profile.role;

  /* ================= COMMON CARD ================= */
  const HeaderCard = (
    <div className="bg-white rounded-xl shadow p-6 flex items-center gap-6">
      {profile.avatar ? (
        <img
          src={profile.avatar}
          className="w-24 h-24 rounded-full object-cover border"
          alt="avatar"
        />
      ) : (
        <AccountCircle sx={{ fontSize: 96 }} />
      )}

      <div>
        <h2 className="text-xl font-bold">{profile.name}</h2>
        <p className="text-gray-600">{profile.email}</p>
        <span className="inline-block mt-2 px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
          {role.toUpperCase()}
        </span>
      </div>
    </div>
  );

  /* ================= RENDER ================= */
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {HeaderCard}

        {/* ===== UPDATE PROFILE (ALL ROLES) ===== */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="font-semibold text-gray-700 mb-4">
            Thông tin cá nhân
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <input
              className="input"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Họ tên"
            />
            <input
              className="input"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="Số điện thoại"
            />
            <select
              className="input"
              value={form.sex}
              onChange={(e) => setForm({ ...form, sex: e.target.value })}
            >
              <option value="male">Nam</option>
              <option value="female">Nữ</option>
              <option value="other">Khác</option>
            </select>
            <input
              type="date"
              className="input"
              value={form.date_of_birth}
              onChange={(e) =>
                setForm({
                  ...form,
                  date_of_birth: e.target.value,
                })
              }
            />
          </div>

          <button
            onClick={handleSave}
            className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700"
          >
            Lưu thay đổi
          </button>
        </div>

        {/* ===== STUDENT ===== */}
        {role === "student" && (
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-green-600 mb-4">
              Tiến độ luyện thi HSK
            </h3>

            {profile.stats?.length ? (
              profile.stats.map((stat, i) => {
                const percent = Math.round((stat.learned / stat.total) * 100);
                return (
                  <div key={i} className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>{stat.category}</span>
                      <span>{percent}%</span>
                    </div>
                    <LinearProgress
                      value={percent}
                      variant="determinate"
                      sx={{ height: 10, borderRadius: 5 }}
                    />
                  </div>
                );
              })
            ) : (
              <p className="text-sm text-gray-500">Chưa có dữ liệu học tập</p>
            )}
          </div>
        )}

        {/* ===== TEACHER ===== */}
        {role === "teacher" && (
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-indigo-600 mb-2">
              Hồ sơ giảng viên
            </h3>
            <p className="text-gray-600 text-sm">
              Bạn có thể quản lý khóa học và học viên tại trang Teacher
              Dashboard.
            </p>
          </div>
        )}

        {/* ===== ADMIN ===== */}
        {role === "admin" && (
          <div className="bg-white rounded-xl shadow p-6">
            <h3 className="text-lg font-semibold text-red-600 mb-4">
              Quản lý người dùng
            </h3>

            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left">
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b">
                    <td>{u.email}</td>
                    <td>{u.role}</td>
                    <td>{u.status}</td>
                    <td className="space-x-2">
                      <button
                        onClick={() =>
                          updateStatus.mutate({
                            id: u._id,
                            status:
                              u.status === "active" ? "blocked" : "active",
                          })
                        }
                        className="text-blue-600 text-xs"
                      >
                        Toggle
                      </button>
                      <button
                        onClick={() => deleteUser.mutate(u._id)}
                        className="text-red-600 text-xs"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

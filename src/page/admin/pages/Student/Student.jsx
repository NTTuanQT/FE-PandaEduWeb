import { useMemo, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import SearchIcon from "@mui/icons-material/Search";
import StudentCoursesModal from "@/components/StudentCoursesModal/StudentCoursesModal";
import StudentDetailModal from "@/components/StudentDetailModal/StudentDetailModal";
import {
  useUsersByRole,
  useDeleteUser,
  useUpdateStatus,
} from "@/hooks/useAdmin";
import StudentRow from "../../../../components/card/StudentRowAccordion";
import { useNavigate } from "react-router-dom";

const transformStudentData = (s) => ({
  id: s._id,
  _id: s._id, // giữ luôn cho chắc
  name: s.name,
  email: s.email,
  avatar: s.avatar,
  phone: s.phone,
  status: s.status || "pending",
  learningLevel: s.student_profile?.learning_level || "N/A",
  progress: s.student_profile?.progress ?? 0,
});

export default function Student() {
  const navigate = useNavigate()
  // data
  const { data: rawStudents = [], isLoading, error } = useUsersByRole("student");
  const students = useMemo(
    () => rawStudents.map(transformStudentData),
    [rawStudents]
  );

  // mutations
  const delMut = useDeleteUser();
  const statusMut = useUpdateStatus();

  // UI states
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showCoursesModal, setShowCoursesModal] = useState(false);

  // filters
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // all|active|pending|blocked

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();

    return students.filter((s) => {
      const matchText =
        !term ||
        (s.name || "").toLowerCase().includes(term) ||
        (s.email || "").toLowerCase().includes(term) ||
        (s.phone || "").toLowerCase().includes(term);

      const matchStatus =
        statusFilter === "all" ? true : (s.status || "pending") === statusFilter;

      return matchText && matchStatus;
    });
  }, [students, q, statusFilter]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-emerald-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
        <div className="text-rose-600 font-semibold">
          Không thể tải dữ liệu.
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-2 py-2 bg-gradient-to-b from-emerald-50 via-white to-emerald-50">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
              Quản trị học viên
            </div>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">
              👨‍🎓 Học viên
            </h1>
          </div>

          <button
            type="button"
            className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-2xl shadow-sm transition font-extrabold"
            onClick={() => navigate('/admin/create-account')}
          >
            <AddIcon /> Thêm học viên
          </button>
        </div>

        {/* TOOLBAR: search + filter */}
        <div className="rounded-2xl border border-slate-200 bg-white/80 shadow-sm p-3 mb-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            {/* search */}
            <div className="flex-1 flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
              <SearchIcon fontSize="small" className="text-slate-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Tìm theo tên / email / số điện thoại..."
                className="w-full outline-none text-sm text-slate-800 placeholder:text-slate-400"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  className="text-xs font-bold text-slate-500 hover:text-slate-700"
                >
                  Xoá
                </button>
              )}
            </div>

            {/* status filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-slate-700">
                Trạng thái:
              </span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-800"
              >
                <option value="all">Tất cả</option>
                <option value="active">Hoạt động</option>
                <option value="pending">Chờ kích hoạt</option>
                <option value="blocked">Không hoạt động</option>
              </select>
            </div>
          </div>
        </div>

        {/* LIST */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 text-slate-700">
            Không có học viên phù hợp.
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((s) => (
              <StudentRow
                key={s.id}
                student={s}
                isDeleting={delMut.isPending}
                isUpdatingStatus={statusMut.isPending}
                onViewDetail={() => {
                  setSelectedStudent(s);
                  setShowDetailModal(true);
                }}
                onViewCourses={() => {
                  setSelectedStudent(s);
                  setShowCoursesModal(true);
                }}
                onUpdateStatus={(newStatus) =>
                  statusMut.mutateAsync({ id: s.id, status: newStatus })
                }
                onDelete={(id) => delMut.mutateAsync(id)}
              />
            ))}
          </div>
        )}

        {/* MODAL: STUDENT DETAIL */}
        {showDetailModal && selectedStudent && (
          <StudentDetailModal
            studentId={selectedStudent.id}
            onClose={() => setShowDetailModal(false)}
          />
        )}

        {/* MODAL: STUDENT COURSES */}
        {showCoursesModal && selectedStudent && (
          <StudentCoursesModal
            studentId={selectedStudent.id}
            student={selectedStudent}
            onClose={() => setShowCoursesModal(false)}
          />
        )}
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Add } from "@mui/icons-material";
import { useMemo, useState } from "react";
import { useCourses } from "../../../../hooks/useCourses";
import { useUsers } from "../../../../hooks/useUsers";
import CourseCard from "../../../../components/card/CourseCard";

// Debounce simple version
const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useMemo(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
};

const Course = () => {
  const { data: courses, isLoading, error } = useCourses();
  const { data: users, isLoading: isUsersLoading } = useUsers();

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);

  // Map teacher id → teacher name
  const teacherMap = useMemo(() => {
    if (!users) return {};
    return users.reduce((acc, user) => {
      acc[user._id] = user.name;
      return acc;
    }, {});
  }, [users]);

  const filteredCourses = useMemo(() => {
    if (!courses) return [];
    if (!debouncedSearch.trim()) return courses;

    return courses.filter((c) =>
      c.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [courses, debouncedSearch]);

  if (isLoading || isUsersLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-pink-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-pink-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-pink-50">
        <p className="text-red-600 text-lg font-semibold">
          Lỗi khi tải khóa học: {error.message}
        </p>
      </div>
    );
  }

  const totalCourses = filteredCourses.length;

  return (
    <div className="min-h-screen bg-pink-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-5">
          
          {/* Title + count */}
          <div className="flex items-baseline space-x-3">
            <h1 className="text-3xl font-semibold text-pink-700">
              🌸 Khóa học của bạn
            </h1>
            <span className="text-pink-500 text-lg font-medium bg-pink-100 px-3 py-1 rounded-full select-none">
              {totalCourses}
            </span>
          </div>

          {/* Search box */}
          <div className="flex-1 md:max-w-xs">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍 Tìm kiếm khóa học..."
              className="w-full px-4 py-2 rounded-lg border border-pink-300 
                         focus:ring-2 focus:ring-pink-400 focus:border-pink-500 
                         outline-none transition bg-white shadow-sm"
            />
          </div>

          {/* Create Button */}
          <Link
            to="/admin/new-course"
            className="inline-flex items-center gap-2 bg-pink-600 hover:bg-pink-700 
                       text-white font-medium rounded-lg px-5 py-3 shadow-md transition-transform 
                       transform hover:scale-105"
          >
            <Add fontSize="medium" />
            Tạo khóa học mới
          </Link>
        </div>

        {/* Course grid */}
        {totalCourses === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center text-gray-500">
            Không tìm thấy khóa học nào cho từ khóa "{debouncedSearch}" 😢
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filteredCourses.map((course) => (
              <Link
                to={`/admin/courses/${course._id}`}
                key={course._id}
                state={{ course }}
                className="block h-full"
              >
                <CourseCard
                  course={course}
                  teacherName={teacherMap[course.assignedTeacher]}
                />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Course;
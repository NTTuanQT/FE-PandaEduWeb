import React, { useState } from "react";
import { useTeacherCourses } from "@/hooks/useTeacher";
import { useCourseUsers } from "@/hooks/useCourseUser";

const TeacherCoursesModal = ({ teacherId, onClose }) => {
  const { data: courses = [], isLoading, error } = useTeacherCourses(teacherId);
  const [expandedCourseId, setExpandedCourseId] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const { data: courseUsers = [], isLoading: loadingUsers } =
    useCourseUsers(expandedCourseId);

  const toggleCourse = (id) => {
    setExpandedCourseId((prev) => (prev === id ? null : id));
  };

  const calcAverageProgress = (users) => {
    if (!users.length) return 0;
    return Math.round(
      users.reduce((sum, u) => sum + (u.progress ?? 0), 0) / users.length
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl relative 
                      max-h-[90vh] flex flex-col overflow-hidden">

        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
        >
          ✖
        </button>

        <div className="p-6 border-b">
          <h2 className="text-2xl font-bold text-blue-700">
            📘 Khóa học giáo viên đang phụ trách
          </h2>
        </div>

        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {isLoading ? (
            <p>Đang tải...</p>
          ) : error ? (
            <p className="text-red-500">Không thể tải dữ liệu.</p>
          ) : courses.length === 0 ? (
            <p className="text-gray-600">Giáo viên chưa dạy khóa học nào.</p>
          ) : (
            courses.map((course) => {
              const isExpanded = expandedCourseId === course._id;

              return (
                <div
                  key={course._id}
                  className="border rounded-lg p-4 bg-[#F8FCFF]"
                >
                  {/* Header row */}
                  <div
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleCourse(course._id)}
                  >
                    <div>
                      <p className="font-semibold text-lg">{course.title}</p>

                      {/* Avatar Group */}
                      {!isExpanded && (
                        <div className="flex mt-2">
                          {courseUsers.slice(0, 4).map((u, i) => (
                            <img
                              key={i}
                              src={
                                u.avatar ||
                                "https://cdn-icons-png.flaticon.com/512/4140/4140037.png"
                              }
                              className="w-8 h-8 rounded-full border-2 border-white -ml-2 first:ml-0"
                            />
                          ))}

                          {courseUsers.length > 4 && (
                            <span className="ml-2 text-sm text-gray-600">
                              +{courseUsers.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <span className="text-blue-600 font-semibold">
                      {isExpanded ? "▲" : "▼"}
                    </span>
                  </div>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="mt-4 pl-3 border-l space-y-3">
                      {loadingUsers ? (
                        <p>Đang tải học viên...</p>
                      ) : (
                        <>
                          {/* Sĩ số */}
                          <p className="text-gray-700">
                            👥 <strong>Sĩ số:</strong> {courseUsers.length} học viên
                          </p>

                          {/* Average progress */}
                          <p className="text-gray-700">
                            📊 <strong>Tỉ lệ hoàn thành trung bình:</strong>{" "}
                            {calcAverageProgress(courseUsers)}%
                          </p>

                          <hr />

                          {/* Student List */}
                          <ul className="space-y-2">
                            {courseUsers.map((u) => (
                              <li
                                key={u._id}
                                className="bg-white p-3 rounded border flex justify-between items-center"
                              >
                                <div className="flex items-center gap-2">
                                  <img
                                    src={
                                      u.avatar ||
                                      "https://cdn-icons-png.flaticon.com/512/4140/4140037.png"
                                    }
                                    className="w-9 h-9 rounded-full"
                                  />
                                  <div>
                                    <p className="font-medium">{u.name}</p>
                                    <p className="text-sm text-gray-600">
                                      {u.email}
                                    </p>
                                  </div>
                                </div>

                                <button
                                  onClick={() => setSelectedStudent(u)}
                                  className="text-teal-600 hover:text-teal-800 text-sm font-semibold"
                                >
                                  Xem
                                </button>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Student Detail Popup */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
          <div className="bg-white p-6 rounded-xl w-[400px] shadow-xl relative">
            <button
              onClick={() => setSelectedStudent(null)}
              className="absolute top-2 right-3 text-gray-600 hover:text-black"
            >
              ✖
            </button>

            <h3 className="text-xl font-bold mb-4 text-teal-700">
              👤 Thông tin học viên
            </h3>

            <div className="flex items-center gap-3 mb-4">
              <img
                src={
                  selectedStudent.avatar ||
                  "https://cdn-icons-png.flaticon.com/512/4140/4140037.png"
                }
                className="w-14 h-14 rounded-full"
              />
              <div>
                <p className="font-semibold">{selectedStudent.name}</p>
                <p className="text-gray-600">{selectedStudent.email}</p>
              </div>
            </div>

            <p className="text-gray-700">
              📈 <strong>Tiến độ:</strong>{" "}
              {selectedStudent.progress ?? 0}%
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherCoursesModal;
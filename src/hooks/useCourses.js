import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../network/httpRequest";

export const COURSE_KEYS = {
  all: ["courses"],
  list: () => [...COURSE_KEYS.all, "list"],
  detail: (id) => [...COURSE_KEYS.all, "detail", id],
  teacherWithStudents: () => [...COURSE_KEYS.all, "teacher-with-students"],
  studentDetail: (studentId) => [
    ...COURSE_KEYS.all,
    "student-detail",
    studentId,
  ],
};

export const courseApi = {
  getAllCourses: async () => {
    const res = await axiosInstance.get("/courses/get-courses-for-admin");
    return res.data.data;
  },

  getCourseById: async (id) => {
    const res = await axiosInstance.get(`/courses/course-detail/${id}`);
    return res.data.data;
  },

  getCoursesForTeacherWithStudents: async () => {
    const res = await axiosInstance.get(
      "/courses/get-courses-for-teacher-with-students"
    );
    return res.data.data;
  },

  getCoursesForStudentDetail: async (studentId) => {
    const res = await axiosInstance.get(
      "/courses/get-courses-for-student-detail",
      { params: { studentId } }
    );
    return res.data.data;
  },
};

export const useCourses = () =>
  useQuery({
    queryKey: COURSE_KEYS.list(),
    queryFn: courseApi.getAllCourses,
  });

export const useCourseById = (id) =>
  useQuery({
    queryKey: COURSE_KEYS.detail(id),
    queryFn: () => courseApi.getCourseById(id),
    enabled: !!id,
  });

export const useCoursesTeacherWithStudents = () =>
  useQuery({
    queryKey: COURSE_KEYS.teacherWithStudents(),
    queryFn: courseApi.getCoursesForTeacherWithStudents,
  });

export const useCoursesStudentDetail = (studentId) =>
  useQuery({
    queryKey: COURSE_KEYS.studentDetail(studentId),
    queryFn: () => courseApi.getCoursesForStudentDetail(studentId),
    enabled: !!studentId,
  });

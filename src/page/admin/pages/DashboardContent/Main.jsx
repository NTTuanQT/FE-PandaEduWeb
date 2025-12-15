import React, { useMemo } from 'react'
import {
  People,
  Book,
  Movie,
  Description,
  TrendingUp,
  School,
} from '@mui/icons-material'
import { useAdminDashboard } from '@/hooks/useAdminDashboard'
import { useCourses } from '@/hooks/useCourses'
import { useTeachers } from '@/hooks/useTeacher'
import { useStudents } from '@/hooks/useStudents'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from 'recharts'

const COLORS = ['#ef4444', '#0ea5e9', '#22c55e']

/* ================= STAT CARD ================= */
const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-800">{value}</p>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        {icon}
      </div>
    </div>
  </div>
)

/* ================= INFO CARD ================= */
const InfoCard = ({ title, value, subtitle }) => (
  <div className="bg-white rounded-xl p-5 shadow-sm">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-2xl font-semibold text-gray-800">{value}</p>
    {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
  </div>
)

/* ================= CHART CARD ================= */
const ChartCard = ({ title, subtitle, children }) => (
  <div className="bg-white rounded-xl shadow-sm p-6">
    <div className="mb-4">
      <h3 className="font-semibold text-gray-800">{title}</h3>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
    </div>
    {children}
  </div>
)

/* ================= MAIN DASH ================= */
const MainDash = () => {
  const { data: dashboard, isLoading } = useAdminDashboard()
  const { data: courses = [] } = useCourses()
  const { data: students = [] } = useStudents('student')
  const { data: teachers = [] } = useTeachers('teacher')

  /* -------- STATS -------- */
  const totalUsers = students.length + teachers.length
  const activeUsers =
    (dashboard?.activeStudents || 0) + (dashboard?.activeTeachers || 0)

  const stats = [
    {
      title: 'Giáo viên',
      value: teachers.length,
      icon: <People className="text-red-600" />,
      color: 'bg-red-100',
    },
    {
      title: 'Học viên',
      value: students.length,
      icon: <Book className="text-blue-600" />,
      color: 'bg-blue-100',
    },
    {
      title: 'Khoá học',
      value: courses.length,
      icon: <Movie className="text-green-600" />,
      color: 'bg-green-100',
    },
    {
      title: 'Người dùng hoạt động',
      value: activeUsers,
      icon: <Description className="text-purple-600" />,
      color: 'bg-purple-100',
    },
  ]

  /* -------- CHART DATA -------- */
  const userCompareChart = useMemo(
    () => [
      { name: 'Học viên', value: students.length },
      { name: 'Giáo viên', value: teachers.length },
    ],
    [students, teachers]
  )

  const courseChart = useMemo(
    () => [{ name: 'Khoá học', total: courses.length }],
    [courses]
  )

  if (isLoading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Đang tải dữ liệu...
      </div>
    )
  }

  return (
    <main className="flex-1 p-6 bg-gray-100 space-y-8">
      {/* HEADER */}
      <div>
        <h2 className="text-3xl font-bold text-gray-800">
          Tổng quan hệ thống
        </h2>
      
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <StatCard key={i} {...s} />
        ))}
      </div>

      {/* QUICK INSIGHT */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <InfoCard
          title="Tổng người dùng"
          value={totalUsers}
          subtitle="Học viên + Giáo viên"
        />
        <InfoCard
          title="Tỷ lệ hoạt động"
          value={
            totalUsers
              ? `${Math.round((activeUsers / totalUsers) * 100)}%`
              : '0%'
          }
          subtitle="Active users"
        />
        <InfoCard
          title="TB khoá / giáo viên"
          value={
            teachers.length
              ? (courses.length / teachers.length).toFixed(1)
              : 0
          }
          subtitle="Course per teacher"
        />
        <InfoCard
          title="Tăng trưởng"
          value="Ổn định"
          subtitle="Hệ thống đang vận hành tốt"
        />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* LINE */}
        <ChartCard title="So sánh người dùng">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={userCompareChart}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line dataKey="value" stroke="#ef4444" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* PIE */}
        <ChartCard title="Tỷ lệ người dùng">
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={userCompareChart}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {userCompareChart.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* BAR */}
        <ChartCard title="Khoá học">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={courseChart}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="total"
                fill="#0ea5e9"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* SYSTEM SUMMARY */}
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
          <TrendingUp className="text-green-600" />
          Nhận định hệ thống
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">
          Nền tảng đang có <b>{students.length}</b> học viên và{' '}
          <b>{teachers.length}</b> giáo viên hoạt động.
          Tổng số <b>{courses.length}</b> khoá học HSK đang được quản lý.
          Tỷ lệ người dùng hoạt động đạt{' '}
          <b>
            {totalUsers
              ? Math.round((activeUsers / totalUsers) * 100)
              : 0}
            %
          </b>
          , cho thấy hệ thống đang vận hành ổn định.
        </p>
      </div>
    </main>
  )
}

export default MainDash
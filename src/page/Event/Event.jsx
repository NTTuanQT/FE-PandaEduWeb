import React from 'react'

const Event = () => {
    return (
        <div className="min-h-screen bg-white py-10 px-4 sm:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Banner */}
                <div className="rounded-2xl overflow-hidden shadow-xl mb-10">
                    <img
                        src="https://thedragon.edu.vn/wp-content/uploads/2024/08/BIA-WEB-LUYEN-THI-HSK.png"
                        alt="HSK Event Banner"
                        className="w-full object-cover"
                    />
                </div>

                {/* Intro Text */}
                <div className="text-center mb-10">
                    <h2 className="text-xl sm:text-2xl font-semibold text-red-600 mb-2">
                        Tham gia cộng đồng luyện thi HSK cùng PandaEdu
                    </h2>
                    <ul className="text-sm sm:text-base text-gray-700 space-y-1">
                        <li>⭐ Nhận tài liệu luyện thi HSK miễn phí mỗi tháng</li>
                        <li>⭐ Luyện từ vựng, ngữ pháp, đề thi HSK chuẩn mới</li>
                        <li>⭐ Giao lưu – học nhóm cùng người học tiếng Trung</li>
                    </ul>

                    <button className="mt-6 px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-bold rounded-full shadow-md transition">
                        THAM GIA NGAY
                    </button>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    <FeatureCard
                        title="HSK TỪ VỰNG"
                        description="Học từ vựng HSK theo cấp độ HSK 1 → HSK 6"
                        icon="https://cdn-icons-png.flaticon.com/512/197/197375.png"
                    />
                    <FeatureCard
                        title="HSK NGỮ PHÁP"
                        description="Tổng hợp ngữ pháp trọng tâm trong đề thi HSK"
                        icon="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
                    />
                    <FeatureCard
                        title="THI THỬ HSK"
                        description="Làm đề thi HSK online – chấm điểm tự động"
                        icon="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                    />
                </div>
            </div>
        </div>
    )
}

const FeatureCard = ({ title, description, icon }) => {
    return (
        <div className="bg-white border rounded-xl shadow-lg p-5 flex flex-col items-center text-center hover:shadow-2xl hover:scale-105 transition">
            <img src={icon} alt={title} className="w-16 h-16 mb-4" />
            <h3 className="text-lg font-bold text-red-700 mb-2">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
        </div>
    )
}

export default Event
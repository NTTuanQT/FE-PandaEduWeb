import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-emerald-700 via-emerald-800 to-emerald-900 text-white">
      {/* Dải tre ngăn cách phía trên */}
      <div className="h-[3px] w-full bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-300" />

      <div className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Logo & intro */}
          <div>
            <h2 className="text-2xl font-bold flex items-center">
              <span className="text-3xl mr-2">🐼</span>PandaEdu
              <span className="ml-2 text-emerald-200 text-xl font-light">竹院</span>
            </h2>
            <p className="mt-3 text-emerald-100/90 leading-relaxed">
              Nền tảng học <b>tiếng Trung</b> hiện đại — học từ vựng, ngữ pháp, luyện nghe và hội thoại
              theo chuẩn HSK, giúp bạn tiến bộ từng ngày 🌱
            </p>
           
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-emerald-500 pb-2">
              Liên kết nhanh
            </h3>
            <ul className="space-y-3">
              <li>
                <Link to="/practice" className="hover:text-amber-300 flex items-center">
                  📚 Luyện tập
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-amber-300 flex items-center">
                  🎓 Khóa học HSK
                </Link>
              </li>
              <li>
                <Link to="/manage-document" className="hover:text-amber-300 flex items-center">
                  📖 Tài liệu học
                </Link>
              </li>
              <li>
                <Link to="/event" className="hover:text-amber-300 flex items-center">
                  🗓️ Sự kiện
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-300 flex items-center">
                  ℹ️ Về PandaEdu
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-emerald-500 pb-2">
              Đăng ký nhận bản tin 🎋
            </h3>
            <p className="text-emerald-100/90 mb-3">
              Nhận mẹo học, từ mới và cập nhật khóa học mới mỗi tuần.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Đã đăng ký nhận tin thành công! 🎍");
              }}
              className="flex"
            >
              <input
                type="email"
                required
                placeholder="Email của bạn"
                className="px-3 py-2 rounded-l-lg w-full text-emerald-900 focus:ring-2 focus:ring-amber-300 outline-none"
              />
              <button
                type="submit"
                className="bg-amber-400 px-4 py-2 rounded-r-lg font-semibold text-emerald-900 hover:bg-amber-300 transition"
              >
                Gửi
              </button>
            </form>
           
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-emerald-600 pt-6 text-center text-sm text-emerald-100/80">
          © {new Date().getFullYear()} PandaEdu 竹院 | All rights reserved
        </div>
      </div>
    </footer>
  );
}

export default Footer;

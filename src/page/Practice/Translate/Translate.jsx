import axiosInstance from '@/network/httpRequest'
import { useState, useEffect } from 'react'
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver'
import SearchIcon from '@mui/icons-material/Search'
import TranslateIcon from '@mui/icons-material/Translate'
import MenuBookIcon from '@mui/icons-material/MenuBook'

export default function TranslateChinese() {
  const [text, setText] = useState('')
  const [translateResult, setTranslateResult] = useState(null)
  const [dictionaryResult, setDictionaryResult] = useState(null)

  useEffect(() => {
    if (!text.trim()) {
      setTranslateResult(null)
      setDictionaryResult(null)
      return
    }

    const timeout = setTimeout(() => {
      handleTranslate()
    }, 500)

    return () => clearTimeout(timeout)
  }, [text])

  const handleTranslate = async () => {
    try {
      // 👇 ĐỔI SANG API VI → ZH (tuỳ backend của bạn)
      const translateRes = await axiosInstance.post(
        '/language/translate/vi-to-zh', // <-- đổi từ vi-to-ja thành vi-to-zh
        { text }
      )
      setTranslateResult(translateRes.data.data)

      // Nếu dictionary vẫn dùng chung endpoint thì giữ nguyên
      const dictRes = await axiosInstance.post(
        '/language/dictionary/lookup',
        { text }
      )
      setDictionaryResult(dictRes.data.data.tratu[0]?.fields || null)
    } catch (error) {
      console.error('Lỗi khi gọi API:', error)
    }
  }

  const speakChinese = (value) => {
    if (!value) return
    const utterance = new SpeechSynthesisUtterance(value)
    utterance.lang = 'zh-CN' // 👈 tiếng Trung
    speechSynthesis.speak(utterance)
  }

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Khung nhập văn bản */}
        <div className="bg-white rounded-xl shadow p-6 border border-red-200">
          <h2 className="text-xl font-semibold text-red-700 mb-4 flex items-center gap-2">
            <SearchIcon /> Nhập từ / câu tiếng Việt
          </h2>
          <textarea
            placeholder="Nhập tiếng Việt muốn dịch sang tiếng Trung..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full h-32 p-4 border border-red-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-red-400"
          />
        </div>

        {/* Kết quả dịch */}
        <div className="bg-white rounded-xl shadow p-6 border border-red-200">
          <h2 className="text-xl font-semibold text-red-700 mb-4 flex items-center gap-2">
            <TranslateIcon /> Kết quả tiếng Trung
          </h2>

          {translateResult ? (
            <div className="mb-6 space-y-4">
              {/* Tiếng Trung */}
              <div className="flex items-center gap-2 flex-wrap">
                <p>
                  <strong className="text-gray-600">Tiếng Trung:</strong>{' '}
                  <span className="text-red-600 text-lg">
                    {translateResult.sentences?.[0]?.trans}
                  </span>
                </p>
                <RecordVoiceOverIcon
                  className="text-red-500 hover:text-red-700 cursor-pointer hover:animate-pulse"
                  onClick={() =>
                    speakChinese(translateResult.sentences?.[0]?.trans)
                  }
                />
              </div>

              {/* Phiên âm (pinyin) nếu API trả về */}
              {translateResult.sentences?.[1]?.translit && (
                <div className="flex items-center gap-2 flex-wrap">
                  <p>
                    <strong className="text-gray-600">Phiên âm (pinyin):</strong>{' '}
                    <span className="text-red-500 italic">
                      {translateResult.sentences[1].translit}
                    </span>
                  </p>
                  <RecordVoiceOverIcon
                    className="text-red-400 hover:text-red-600 cursor-pointer hover:animate-pulse"
                    onClick={() =>
                      speakChinese(translateResult.sentences[1].translit)
                    }
                  />
                </div>
              )}
            </div>
          ) : (
            <p className="text-gray-400">Chưa có kết quả dịch...</p>
          )}

          {/* Từ điển */}
          {dictionaryResult && (
            <div>
              <h3 className="font-semibold text-red-700 mb-2 flex items-center gap-2">
                <MenuBookIcon /> Từ điển:
              </h3>
              <p className="text-base text-gray-800 mb-2">
                <strong>Từ:</strong> {dictionaryResult.word}
              </p>
              <div
                className="text-sm text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: dictionaryResult.fulltext,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
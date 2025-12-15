// src/pages/practice/vocabulary/VocabularyDetail.jsx
import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Button,
  Typography,
  Box,
  IconButton,
  Paper,
  CircularProgress,
  Chip,
} from '@mui/material'
import VolumeUpIcon from '@mui/icons-material/VolumeUp'
import MicIcon from '@mui/icons-material/Mic'
import StopIcon from '@mui/icons-material/Stop'
import { ArrowBack, CheckCircleOutline } from '@mui/icons-material'
import axios from 'axios'
import axiosInstance from '@/network/httpRequest'
import annyang from 'annyang'

const VocabularyDetailStudent = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [vocab, setVocab] = useState(null)
  const [transcript, setTranscript] = useState('')
  const [isRecording, setIsRecording] = useState(false)
  const [mediaRecorder, setMediaRecorder] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [accuracy, setAccuracy] = useState(null)
  const [snackbarMessage, setSnackbarMessage] = useState('')

  // 1) Lấy chi tiết từ vựng HSK
  useEffect(() => {
    const fetchVocabulary = async () => {
      try {
        // backend router: /vocabularies/details/:vocabularyId
        const res = await axiosInstance.get(`/vocabularies/details/${id}`)
        setVocab(res.data.data)
      } catch (err) {
        console.error('Error fetching vocabulary:', err)
      }
    }
    if (id) fetchVocabulary()
  }, [id])

useEffect(() => {
    if (typeof annyang === 'undefined' || !annyang) return
  
    if (!isRecording) {
      annyang.abort()
      return
    }
  
    annyang.setLanguage('zh-CN')
  
    const handleResult = (userSaid) => {
      if (Array.isArray(userSaid) && userSaid[0]) {
        setTranscript(userSaid[0])
      }
    }
  
    annyang.addCallback('result', handleResult)
    annyang.start()
  
    return () => {
      annyang.removeCallback('result', handleResult) // 👈 đúng API
      annyang.abort()
    }
  }, [isRecording])

  const startRecording = () => {
    setSnackbarMessage('')
    if (!navigator.mediaDevices) return

    navigator.mediaDevices
      .getUserMedia({ audio: true })
      .then((stream) => {
        const recorder = new MediaRecorder(stream)
        const audioChunks = []

        recorder.ondataavailable = (event) => {
          audioChunks.push(event.data)
        }

        recorder.start()
        setMediaRecorder(recorder)
        setIsRecording(true)

        recorder.onstop = () => {
          const blob = new Blob(audioChunks, { type: 'audio/wav' })
          analyzeWord(blob)
        }
      })
      .catch((err) => console.error('Error accessing audio stream:', err))
  }

  const stopRecording = () => {
    if (mediaRecorder && isRecording) {
      mediaRecorder.stop()
      setIsRecording(false)
    }
  }

  // 3) Gửi audio sang service phân tích phát âm
  const analyzeWord = async (blob) => {
    if (!blob || !vocab) {
      setSnackbarMessage('Vui lòng ghi âm trước!')
      return
    }

    setIsAnalyzing(true)
    const formData = new FormData()
    formData.append('target_word', vocab.chinese) // 👈 dùng chữ Hán
    formData.append('audio', blob, 'audio.wav')

    try {
      const response = await axios.post('http://127.0.0.1:8000/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      const data = response.data
      setSnackbarMessage(data.feedback || 'Phân tích phát âm thành công!')
      setAccuracy(data.accuracy)
    } catch (error) {
      console.error('Error analyzing word:', error)
      setSnackbarMessage(
        error?.response?.data?.error || 'Có lỗi khi phân tích phát âm.'
      )
    } finally {
      setIsAnalyzing(false)
    }
  }

  // 4) TTS tiếng Trung – fallback nếu không có audioUrl
  const speakChinese = () => {
    if (!vocab) return
    if (vocab.audioUrl) {
      const audio = new Audio(vocab.audioUrl)
      audio.play().catch(() => {})
      return
    }
    const utterance = new SpeechSynthesisUtterance(vocab.chinese)
    utterance.lang = 'zh-CN'
    speechSynthesis.speak(utterance)
  }

  const handleBack = () => {
    navigate('/practice/vocabulary')
  }

  if (!vocab) {
    return (
      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <CircularProgress />
        <Typography sx={{ mt: 2 }}>Đang tải từ vựng...</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ maxWidth: '1100px', mx: 'auto', px: 3, py: 5 }}>
      {/* nút quay lại */}
      <Button
        variant="outlined"
        onClick={handleBack}
        startIcon={<ArrowBack />}
        sx={{ mb: 3, borderRadius: 999, textTransform: 'none' }}
      >
        Quay lại danh sách từ vựng
      </Button>

      {/* Card chính */}
      <Paper
        elevation={4}
        sx={{
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.3fr' },
          columnGap: 4,
          rowGap: 3,
        }}
      >
        {/* Cột trái: chữ Hán */}
        <Box
          sx={{
            borderRight: { xs: 'none', md: '1px solid #f3f4f6' },
            pr: { xs: 0, md: 3 },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            <Typography
              variant="caption"
              sx={{
                color: '#fb7185',
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: 'uppercase',
              }}
            >
              {vocab.level || 'HSK ?'} · HSK
            </Typography>

            <Typography
              sx={{
                mt: 2,
                fontSize: { xs: '3.4rem', md: '4.2rem' },
                fontWeight: 800,
                lineHeight: 1.1,
                color: '#111827',
              }}
            >
              {vocab.chinese}
            </Typography>

            {vocab.pinyin && (
              <Typography
                variant="h6"
                sx={{ mt: 1.5, color: '#fb7185', fontWeight: 600 }}
              >
                {vocab.pinyin}
              </Typography>
            )}

            <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {vocab.level && (
                <Chip size="small" label={vocab.level} color="error" variant="outlined" />
              )}
              {vocab.wordType && (
                <Chip size="small" label={vocab.wordType} variant="outlined" />
              )}
            </Box>
          </Box>

          {/* nút nghe phát âm */}
          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              color="error"
              startIcon={<VolumeUpIcon />}
              onClick={speakChinese}
              sx={{ borderRadius: 999, textTransform: 'none' }}
            >
              Nghe phát âm
            </Button>
          </Box>
        </Box>

        {/* Cột phải: nghĩa tiếng Việt + ví dụ + note */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            variant="caption"
            sx={{
              color: '#6b7280',
              fontWeight: 600,
              letterSpacing: 1.2,
              textTransform: 'uppercase',
            }}
          >
            Nghĩa tiếng Việt
          </Typography>
          <Typography
            variant="h4"
            sx={{ mt: 1, fontWeight: 800, color: '#111827' }}
          >
            {vocab.vietnamese}
          </Typography>

          {vocab.note && (
            <Typography
              variant="body2"
              sx={{ mt: 1, color: 'text.secondary', fontStyle: 'italic' }}
            >
              Ghi chú: {vocab.note}
            </Typography>
          )}

          {vocab.example &&
            (vocab.example.chinese ||
              vocab.example.pinyin ||
              vocab.example.vietnamese) && (
              <Box sx={{ mt: 3 }}>
                <Typography
                  variant="subtitle2"
                  sx={{ fontWeight: 700, mb: 1 }}
                >
                  Ví dụ
                </Typography>
                {vocab.example.chinese && (
                  <Typography sx={{ fontSize: 18, fontWeight: 600 }}>
                    {vocab.example.chinese}
                  </Typography>
                )}
                {vocab.example.pinyin && (
                  <Typography sx={{ color: 'text.secondary', mt: 0.5 }}>
                    {vocab.example.pinyin}
                  </Typography>
                )}
                {vocab.example.vietnamese && (
                  <Typography sx={{ color: 'text.secondary', mt: 0.5 }}>
                    {vocab.example.vietnamese}
                  </Typography>
                )}
              </Box>
            )}
        </Box>
      </Paper>

      {/* KHỐI LUYỆN PHÁT ÂM */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
          Luyện phát âm
        </Typography>
        <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
          Nhấn nút micro để đọc từ này bằng tiếng Trung. Hệ thống sẽ ghi âm và
          phân tích độ chính xác phát âm của bạn.
        </Typography>

        {isAnalyzing ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
            <CircularProgress size={24} />
            <Typography>Đang phân tích...</Typography>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              color={isRecording ? 'error' : 'primary'}
              onClick={isRecording ? stopRecording : startRecording}
              startIcon={isRecording ? <StopIcon /> : <MicIcon />}
              sx={{ textTransform: 'none', borderRadius: 999 }}
            >
              {isRecording ? 'Dừng ghi âm' : 'Bắt đầu ghi âm'}
            </Button>
          </Box>
        )}

        {transcript && (
          <Typography variant="body2" sx={{ mt: 2 }}>
            Hệ thống nghe được: <strong>{transcript}</strong>
          </Typography>
        )}

        {accuracy !== null && (
          <Typography
            variant="body1"
            sx={{ mt: 1.5, fontWeight: 700, color: '#16a34a' }}
          >
            Độ chính xác phát âm: {accuracy}%
          </Typography>
        )}

        {snackbarMessage && (
          <Box
            sx={{
              mt: 3,
              p: 2,
              borderRadius: 2,
              border: '1px solid #bbf7d0',
              bgcolor: '#f0fdf4',
              color: '#166534',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleOutline fontSize="small" />
              <Typography sx={{ fontWeight: 600 }}>
                Kết quả phân tích
              </Typography>
            </Box>
            <Typography sx={{ mt: 1 }}>{snackbarMessage}</Typography>
          </Box>
        )}
      </Box>
    </Box>
  )
}

export default VocabularyDetailStudent
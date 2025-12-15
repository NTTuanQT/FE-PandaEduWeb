"use client";

import React from "react";
import {
  Container,
  Box,
  Grid,
  Button,
  Card,
  CardContent,
  Typography,
  Avatar,
  Rating,
  Stack,
} from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import HeadsetIcon from "@mui/icons-material/Headset";
import MicIcon from "@mui/icons-material/Mic";
import TranslateIcon from "@mui/icons-material/Translate";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import BarChartIcon from "@mui/icons-material/BarChart";
import PsychologyIcon from "@mui/icons-material/Psychology";
import GroupIcon from "@mui/icons-material/Group";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useNavigate } from "react-router-dom";

export default function ChinesePracticeUI() {
  const navigate = useNavigate();
  const brand = {
    main: "#246BFD",
    accent: "#00C2A8",
    muted: "#64748B",
    bgSoft: "#F7FAFF",
  };

  const practices = [
    {
      icon: MenuBookIcon,
      title: "Học Từ Vựng",
      description: "Học từ vựng tinh lọc theo chủ đề và trình độ",
      color: brand.main,
    },
    {
      icon: VolumeUpIcon,
      title: "Nhập Bằng Pinyín",
      description: "Nắm vững pinyín, tự động nhận dạng thanh điệu",
      color: "#10B981",
    },
    {
      icon: HeadsetIcon,
      title: "Luyện Nghe",
      description: "Thích ứng với các giọng nói và tốc độ khác nhau",
      color: "#7C3AED",
    },
    {
      icon: MicIcon,
      title: "Luyện Nói",
      description: "Phản hồi thời gian thực và hướng dẫn phát âm",
      color: "#EF4444",
    },
    {
      icon: TranslateIcon,
      title: "Trò Chơi Dịch",
      description: "Dịch nhanh Tiếng Trung ↔ Tiếng Việt",
      color: "#F59E0B",
    },
    {
      icon: BookmarkIcon,
      title: "Thẻ Ghi Nhớ",
      description: "Hệ thống lặp lại theo khoảng thời gian thông minh",
      color: "#EC4899",
    },
  ];

  const levels = [
    { level: "HSK 1", words: "150 từ", lessons: "10 bài" },
    { level: "HSK 2", words: "300 từ", lessons: "20 bài" },
    { level: "HSK 3", words: "600 từ", lessons: "30 bài" },
    { level: "HSK 4", words: "1200 từ", lessons: "40 bài" },
    { level: "HSK 5", words: "2500 từ", lessons: "50 bài" },
    { level: "HSK 6", words: "5000 từ", lessons: "60 bài" },
  ];

  const features = [
    {
      icon: FlashOnIcon,
      title: "Học Tập Thông Minh",
      description: "Con đường học tập được cá nhân hóa bằng AI",
    },
    {
      icon: BarChartIcon,
      title: "Trực Quan Hóa Dữ Liệu",
      description: "Theo dõi tiến độ bằng biểu đồ và báo cáo",
    },
    {
      icon: PsychologyIcon,
      title: "Tăng Cường Trí Nhớ",
      description: "Hệ thống lặp lại theo khoa học giúp ghi nhớ lâu",
    },
    {
      icon: GroupIcon,
      title: "Tương Tác Cộng Đồng",
      description: "Giao lưu, chia sẻ với người học toàn cầu",
    },
  ];

  const testimonials = [
    {
      name: "Nguyễn Văn An",
      role: "Học sinh",
      content: "Chỉ sau 3 tháng, tôi đã vượt qua kì thi HSK 3!",
      rating: 5,
    },
    {
      name: "Maria",
      role: "Học sinh Tây Ban Nha",
      content: "Tính năng luyện nghe rất hữu ích.",
      rating: 5,
    },
    {
      name: "Trần Thị Hoa",
      role: "Nhân viên văn phòng",
      content: "15 phút mỗi ngày là đủ để tiến bộ.",
      rating: 5,
    },
  ];

  return (
    <Box
      component="main"
      sx={{ minHeight: "100vh", bgcolor: brand.bgSoft, pb: 8 }}
    >
      {/* HERO */}
      <Box
        sx={{
          py: { xs: 8, md: 14 },
          background: `linear-gradient(90deg, ${brand.main}11, ${
            brand.accent || "#00C2A8"
          }11)`,
        }}
      >
        <Container>
          <Box sx={{ textAlign: "center", maxWidth: 900, mx: "auto" }}>
            <Box
              sx={{
                display: "inline-block",
                mb: 2,
                px: 2,
                py: 0.5,
                borderRadius: 2,
                bgcolor: "#E8F0FF",
                color: brand.main,
                fontWeight: 600,
                fontSize: 13,
              }}
            >
              Nền Tảng Luyện Tập HSK Mới
            </Box>

            <Typography
              component="h1"
              variant="h3"
              sx={{ fontWeight: 800, mt: 2, mb: 2 }}
            >
              Nắm Vững{" "}
              <Box
                component="span"
                sx={{
                  background: "linear-gradient(90deg,#246BFD,#00C2A8)",
                  WebkitBackgroundClip: "text",
                  color: "transparent",
                }}
              >
                Tinh Tế Tiếng Trung
              </Box>
              , Vượt Qua Kì Thi HSK Dễ Dàng
            </Typography>

            <Typography sx={{ color: brand.muted, fontSize: 16, mb: 4 }}>
              Học tập có hệ thống, ôn tập thông minh, nhận phản hồi thực tế -
              hành trình học tiếng Trung của bạn không còn cô đơn.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={2}
              justifyContent="center"
              sx={{ mb: 5 }}
            >
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 4, py: 1.5, bgcolor: brand.main }}
                onClick={() => navigate('/practice')}
              >
                Bắt Đầu Luyện Tập Ngay
              </Button>
              
            </Stack>

            <Grid container spacing={2} sx={{ mt: 3 }} justifyContent="center">
              <Grid item xs={4} sm={3} md={2}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: brand.main }}
                >
                  10K+
                </Typography>
                <Typography sx={{ color: brand.muted, fontSize: 13 }}>
                  Từ Vựng Tinh Lọc
                </Typography>
              </Grid>
              <Grid item xs={4} sm={3} md={2}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: brand.main }}
                >
                  50+
                </Typography>
                <Typography sx={{ color: brand.muted, fontSize: 13 }}>
                  Bài Luyện Tập Tương Tác
                </Typography>
              </Grid>
              <Grid item xs={4} sm={3} md={2}>
                <Typography
                  variant="h5"
                  sx={{ fontWeight: 700, color: brand.main }}
                >
                  95%
                </Typography>
                <Typography sx={{ color: brand.muted, fontSize: 13 }}>
                  Tỷ Lệ Vượt Qua
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>

      {/* PRACTICES */}
      <Box sx={{ py: { xs: 6, md: 10 } }}>
        <Container>
          <Box sx={{ textAlign: "center", maxWidth: 720, mx: "auto", mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              Trải Nghiệm Luyện Tập Đa Chiều
            </Typography>
            <Typography sx={{ color: brand.muted }}>
              6 chuyên đề nâng cao toàn diện trình độ tiếng Trung của bạn
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {practices.map((p, idx) => {
              const Icon = p.icon;
              return (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Card
                    variant="outlined"
                    sx={{
                      height: "100%",
                      display: "flex",
                      alignItems: "stretch",
                      transition: "transform .18s",
                      "&:hover": {
                        transform: "translateY(-6px)",
                        boxShadow: 6,
                      },
                    }}
                  >
                    <CardContent
                      sx={{ display: "flex", gap: 2, alignItems: "center" }}
                    >
                      <Avatar sx={{ bgcolor: p.color, width: 56, height: 56 }}>
                        <Icon sx={{ color: "#fff" }} />
                      </Avatar>
                      <Box>
                        <Typography sx={{ fontWeight: 700 }}>
                          {p.title}
                        </Typography>
                        <Typography sx={{ color: brand.muted, fontSize: 14 }}>
                          {p.description}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      </Box>

      {/* LEVELS */}
      <Box sx={{ py: { xs: 6, md: 10 }, bgcolor: "#fff" }}>
        <Container>
          <Box sx={{ textAlign: "center", mb: 4 }}>
            <Typography variant="h4" sx={{ fontWeight: 700 }}>
              6 Cấp Độ HSK
            </Typography>
            <Typography sx={{ color: brand.muted }}>
              Hành trình học tập hoàn chỉnh từ sơ cấp đến thành thạo
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {levels.map((lvl, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <Card
                  sx={{
                    p: 2,
                    height: "100%",
                    position: "relative",
                    "&:hover": { boxShadow: 8 },
                  }}
                >
                  <CardContent>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "start",
                      }}
                    >
                      <Typography sx={{ fontWeight: 800, fontSize: 20 }}>
                        {lvl.level}
                      </Typography>
                      <CheckCircleIcon color="primary" sx={{ opacity: 0.9 }} />
                    </Box>

                    <Box sx={{ mt: 2 }}>
                      <Typography sx={{ color: brand.muted }}>
                        📚 {lvl.words}
                      </Typography>
                      <Typography sx={{ color: brand.muted }}>
                        📖 {lvl.lessons}
                      </Typography>
                    </Box>

                    <Button
                      variant="contained"
                      fullWidth
                      sx={{ mt: 3, bgcolor: brand.main }}
                      onClick={() => navigate('/practice/pinyin')}
                    >
                      Chọn Cấp Độ Này
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FEATURES & TESTIMONIALS */}
      <Container sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
              Tại Sao Chọn Chúng Tôi?
            </Typography>
            <Typography sx={{ color: brand.muted, mb: 3 }}>
              Cung cấp trải nghiệm học tiếng Trung tốt nhất
            </Typography>

            <Stack spacing={2}>
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <Card
                    key={i}
                    variant="outlined"
                    sx={{ display: "flex", gap: 2, alignItems: "center", p: 2 }}
                  >
                    <Avatar sx={{ bgcolor: "#F1F5F9" }}>
                      <Icon sx={{ color: brand.main }} />
                    </Avatar>
                    <Box>
                      <Typography sx={{ fontWeight: 700 }}>
                        {f.title}
                      </Typography>
                      <Typography sx={{ color: brand.muted }}>
                        {f.description}
                      </Typography>
                    </Box>
                  </Card>
                );
              })}
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
              Đánh Giá Của Học Viên
            </Typography>
            <Stack spacing={2}>
              {testimonials.map((t, i) => (
                <Card key={i} variant="outlined" sx={{ p: 2 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "start",
                    }}
                  >
                    <Box>
                      <Rating value={t.rating} readOnly size="small" />
                      <Typography sx={{ fontStyle: "italic", mt: 1 }}>
                        "{t.content}"
                      </Typography>
                      <Typography sx={{ fontWeight: 700, mt: 1 }}>
                        {t.name}
                      </Typography>
                      <Typography sx={{ color: brand.muted, fontSize: 12 }}>
                        {t.role}
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Container>

      
    </Box>
  );
}

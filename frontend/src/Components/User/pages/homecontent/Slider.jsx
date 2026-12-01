import React, { useEffect, useState } from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { keyframes, styled } from "@mui/system";
import { Link } from "react-router-dom";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import VideoCallIcon from "@mui/icons-material/VideoCall";
import AccessTimeFilledIcon from "@mui/icons-material/AccessTimeFilled";
import heroImg from "../../assets/h1_hero.png";

const fadeSlide = keyframes`
  0% {
    opacity: 0;
    transform: translateY(8px);
  }
  15%, 85% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-8px);
  }
`;

const pulseDot = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(1.25);
  }
`;

const HeroSection = styled(Box)({
  position: "relative",
  overflow: "hidden",
  background: "linear-gradient(135deg, #050d16 0%, #0a1929 52%, #0e2638 100%)",
  color: "#f8fafc",
  paddingTop: "64px",
  paddingBottom: "72px",
  borderBottom: "1px solid rgba(56, 189, 248, 0.14)",
});

const RotatingWord = styled("span")({
  display: "inline-block",
  fontSize: "inherit",
  fontWeight: "inherit",
  lineHeight: "inherit",
  background: "linear-gradient(90deg, #2dd4bf 0%, #38bdf8 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  animation: `${fadeSlide} 2.6s ease-in-out infinite`,
});

const HERO_WORDS = ["Health", "Recovery", "Well-being", "Future"];

const TRUST_BADGES = [
  { icon: AccessTimeFilledIcon, label: "24/7 Emergency Care" },
  { icon: VideoCallIcon, label: "Online Video Consults" },
  { icon: VerifiedUserIcon, label: "Digital Reports & Billing" },
];

const Screen = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % HERO_WORDS.length);
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  return (
    <HeroSection>
      {/* Subtle clinical ambient glow */}
      <Box
        sx={{
          position: "absolute",
          top: -140,
          right: -100,
          width: 460,
          height: 460,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(20,184,166,0.18) 0%, rgba(20,184,166,0) 70%)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: -160,
          left: -120,
          width: 420,
          height: 420,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56,189,248,0.14) 0%, rgba(56,189,248,0) 70%)",
          pointerEvents: "none",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={7}>
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 1.25,
                mb: 3,
                px: 1.75,
                py: 0.75,
                borderRadius: "999px",
                bgcolor: "rgba(20, 184, 166, 0.12)",
                color: "#5eead4",
                border: "1px solid rgba(45, 212, 191, 0.3)",
                fontWeight: 600,
                letterSpacing: "0.05em",
                fontSize: { xs: "0.7rem", sm: "0.75rem" },
              }}
            >
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  flexShrink: 0,
                  borderRadius: "50%",
                  bgcolor: "#2dd4bf",
                  animation: `${pulseDot} 1.8s ease-in-out infinite`,
                }}
              />
              <span>HEALTH HAVEN • 24/7 DIGITAL CARE</span>
            </Box>

            <Typography
              variant="h2"
              component="h1"
              sx={{
                fontWeight: 800,
                lineHeight: 1.15,
                fontSize: { xs: "2.25rem", sm: "3rem", md: "3.5rem" },
                mb: 2.5,
                color: "#f8fafc",
              }}
            >
              Precision Care Built Around Your{" "}
              <RotatingWord key={HERO_WORDS[currentIndex]}>
                {HERO_WORDS[currentIndex]}
              </RotatingWord>
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: "#94a3b8",
                fontSize: { xs: "1rem", md: "1.125rem" },
                lineHeight: 1.75,
                maxWidth: 600,
                mb: 4,
              }}
            >
              Streamlined hospital management connecting patients, specialists,
              and clinical teams. Book appointments, access diagnostic reports,
              join secure video consultations, and request emergency dispatch in
              seconds.
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.75}
              sx={{ mb: 4.5, flexWrap: { sm: "wrap" }, rowGap: 1.5 }}
            >
              <Button
                component={Link}
                to="/doctor"
                variant="contained"
                size="large"
                startIcon={<CalendarMonthIcon />}
                sx={{
                  px: 2.75,
                  py: 1.4,
                  whiteSpace: "nowrap",
                  borderRadius: "10px",
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "0.95rem",
                  background: "linear-gradient(90deg, #0d9488 0%, #0284c7 100%)",
                  boxShadow: "0 10px 25px rgba(13, 148, 136, 0.35)",
                  "&:hover": {
                    background: "linear-gradient(90deg, #14b8a6 0%, #0ea5e9 100%)",
                  },
                }}
              >
                Book Appointment
              </Button>

              <Button
                component={Link}
                to="/ambulance-booking"
                variant="outlined"
                size="large"
                startIcon={<LocalShippingIcon />}
                sx={{
                  px: 2.5,
                  py: 1.4,
                  whiteSpace: "nowrap",
                  borderRadius: "10px",
                  fontWeight: 700,
                  textTransform: "none",
                  fontSize: "0.95rem",
                  color: "#fda4af",
                  borderColor: "rgba(244, 63, 94, 0.45)",
                  bgcolor: "rgba(244, 63, 94, 0.08)",
                  "&:hover": {
                    borderColor: "#fb7185",
                    bgcolor: "rgba(244, 63, 94, 0.16)",
                  },
                }}
              >
                Emergency Ambulance
              </Button>

              <Button
                component={Link}
                to="/services"
                variant="text"
                size="large"
                startIcon={<MedicalServicesIcon />}
                sx={{
                  px: 2,
                  py: 1.4,
                  whiteSpace: "nowrap",
                  borderRadius: "10px",
                  fontWeight: 600,
                  textTransform: "none",
                  fontSize: "0.95rem",
                  color: "#cbd5e1",
                  "&:hover": {
                    color: "#ffffff",
                    bgcolor: "rgba(148, 163, 184, 0.1)",
                  },
                }}
              >
                Our Services
              </Button>
            </Stack>

            <Stack
              direction="row"
              flexWrap="wrap"
              gap={2.5}
              sx={{ pt: 1, borderTop: "1px solid rgba(148, 163, 184, 0.15)" }}
            >
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <Stack
                  key={label}
                  direction="row"
                  alignItems="center"
                  spacing={1}
                  sx={{ pt: 1.5 }}
                >
                  <Icon sx={{ fontSize: 18, color: "#2dd4bf" }} />
                  <Typography variant="body2" sx={{ color: "#cbd5e1", fontWeight: 500 }}>
                    {label}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={5}>
            <Box
              sx={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
                border: "1px solid rgba(56, 189, 248, 0.25)",
                boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
                bgcolor: "#0f2234",
              }}
            >
              <Box
                component="img"
                src={heroImg}
                alt="Health Haven clinical team"
                sx={{
                  width: "100%",
                  height: { xs: 320, md: 420 },
                  objectFit: "cover",
                  objectPosition: "top center",
                  display: "block",
                  filter: "brightness(0.88) contrast(1.06)",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(5,13,22,0) 45%, rgba(5,13,22,0.92) 100%)",
                }}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 20,
                  left: 20,
                  right: 20,
                  p: 2,
                  borderRadius: "12px",
                  bgcolor: "rgba(10, 25, 41, 0.85)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(45, 212, 191, 0.28)",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{ color: "#2dd4bf", fontWeight: 700, mb: 0.5 }}
                >
                  24/7 Emergency Helpline
                </Typography>
                <Typography variant="body2" sx={{ color: "#e2e8f0" }}>
                  Ahmedabad Science City • +91 7990743263
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </HeroSection>
  );
};

export default Screen;

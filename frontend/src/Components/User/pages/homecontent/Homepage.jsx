import React from "react";
import { Avatar, Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import BiotechIcon from "@mui/icons-material/Biotech";
import FavoriteIcon from "@mui/icons-material/Favorite";
import HealingTwoToneIcon from "@mui/icons-material/HealingTwoTone";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import PersonSearchIcon from "@mui/icons-material/PersonSearch";
import ScienceIcon from "@mui/icons-material/Science";
import SpaIcon from "@mui/icons-material/Spa";
import VisibilityIcon from "@mui/icons-material/Visibility";
import LoginIcon from "@mui/icons-material/Login";
import Screen from "./Slider";
import Departments from "./Departments";
import Gallery from "./Gallery";
import h1_hero from "../../assets/h1_hero.png";

const CLINICAL_STATS = [
  { value: "24/7", label: "Emergency & Trauma Dispatch" },
  { value: "15+", label: "Specialized Clinical Units" },
  { value: "Video", label: "Telemedicine Consultations" },
  { value: "100%", label: "Digital Reports & Khalti Billing" },
];

const QUICK_PORTALS = [
  {
    icon: PersonSearchIcon,
    title: "Find a Specialist",
    description:
      "Search verified hospital doctors by specialty and schedule your consultation date and time online.",
    cta: "Browse Doctors",
    to: "/doctor",
    accent: "#2dd4bf",
  },
  {
    icon: LocalShippingIcon,
    title: "Emergency Ambulance",
    description:
      "Request rapid ambulance dispatch directly through our hospital response desk when every minute counts.",
    cta: "Book Ambulance",
    to: "/ambulance-booking",
    accent: "#fb7185",
  },
  {
    icon: LoginIcon,
    title: "Patient & Doctor Portals",
    description:
      "Review appointment history, download medical prescriptions, join video rooms, and settle invoices.",
    cta: "Sign In",
    to: "/login",
    secondaryCta: "Doctor Login",
    secondaryTo: "/doctorlogin",
    accent: "#38bdf8",
  },
];

const DEPARTMENTS = [
  {
    name: "Anesthesiology & Critical Care",
    description: "Perioperative pain management, ICU life support, and acute trauma stabilization.",
    icon: MonitorHeartIcon,
  },
  {
    name: "Clinical Biochemistry",
    description: "Rapid metabolic panels, biomarker screening, and automated lab diagnostics.",
    icon: ScienceIcon,
  },
  {
    name: "Department of Dermatology",
    description: "Evidence-based clinical skin, hair, and reconstructive dermatology care.",
    icon: SpaIcon,
  },
  {
    name: "Microbiology & Pathology",
    description: "Infectious disease diagnostics, culture testing, and precision pathology.",
    icon: BiotechIcon,
  },
  {
    name: "Ophthalmology",
    description: "Comprehensive vision diagnostics, retinal screening, and microsurgical eye care.",
    icon: VisibilityIcon,
  },
  {
    name: "Cardiology & Emergency Medicine",
    description: "24/7 cardiac monitoring, urgent triage, and preventive cardiovascular consultations.",
    icon: FavoriteIcon,
  },
];

const Homepage = () => {
  return (
    <Box
      sx={{
        bgcolor: "#061018",
        color: "#f1f5f9",
        width: "100%",
        pb: 8,
      }}
    >
      {/* Hero Banner */}
      <Screen />

      {/* Key Clinical Metrics */}
      <Container maxWidth="lg" sx={{ mt: { xs: 4, md: -4 }, position: "relative", zIndex: 2 }}>
        <Grid container spacing={2.5}>
          {CLINICAL_STATS.map((stat) => (
            <Grid item xs={6} md={3} key={stat.label}>
              <Box
                sx={{
                  p: 3,
                  boxSizing: "border-box",
                  height: "100%",
                  borderRadius: "16px",
                  bgcolor: "#0c1b2a",
                  border: "1px solid rgba(56, 189, 248, 0.2)",
                  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
                }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 800,
                    background: "linear-gradient(90deg, #2dd4bf 0%, #38bdf8 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    mb: 0.5,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ color: "#94a3b8", fontWeight: 500 }}>
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Quick Care Portals */}
      <Container maxWidth="lg" sx={{ mt: 9 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            INTEGRATED HOSPITAL ACCESS
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5 }}>
            Care Pathways at Your Fingertips
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {QUICK_PORTALS.map((portal) => {
            const Icon = portal.icon;
            return (
              <Grid item xs={12} md={4} key={portal.title}>
                <Box
                  sx={{
                    p: 3.5,
                    boxSizing: "border-box",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: "16px",
                    bgcolor: "#0b1825",
                    border: "1px solid rgba(148, 163, 184, 0.16)",
                  }}
                >
                  <Box>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "rgba(15, 34, 52, 0.9)",
                        border: `1px solid ${portal.accent}44`,
                        color: portal.accent,
                        mb: 2.5,
                      }}
                    >
                      <Icon />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc", mb: 1 }}>
                      {portal.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#94a3b8", lineHeight: 1.7, mb: 3 }}>
                      {portal.description}
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={1.5} flexWrap="wrap">
                    <Button
                      component={Link}
                      to={portal.to}
                      variant="contained"
                      size="small"
                      sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        borderRadius: "8px",
                        bgcolor: portal.accent,
                        color: "#041018",
                        "&:hover": {
                          bgcolor: portal.accent,
                          filter: "brightness(1.1)",
                        },
                      }}
                    >
                      {portal.cta}
                    </Button>
                    {portal.secondaryCta && (
                      <Button
                        component={Link}
                        to={portal.secondaryTo}
                        variant="outlined"
                        size="small"
                        sx={{
                          textTransform: "none",
                          fontWeight: 600,
                          borderRadius: "8px",
                          color: "#cbd5e1",
                          borderColor: "rgba(148, 163, 184, 0.3)",
                          "&:hover": {
                            borderColor: "#38bdf8",
                            color: "#ffffff",
                          },
                        }}
                      >
                        {portal.secondaryCta}
                      </Button>
                    )}
                  </Stack>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Clinical Departments */}
      <Container maxWidth="lg" sx={{ mt: 9 }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "flex-end" }}
          spacing={2}
          sx={{ mb: 4 }}
        >
          <Box>
            <Typography
              variant="overline"
              sx={{ color: "#38bdf8", fontWeight: 700, letterSpacing: "0.1em" }}
            >
              CENTERS OF EXCELLENCE
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5 }}>
              Medical Departments
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/services"
            variant="outlined"
            startIcon={<LocalHospitalIcon />}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              color: "#e2e8f0",
              borderColor: "rgba(56, 189, 248, 0.35)",
              "&:hover": {
                borderColor: "#2dd4bf",
                bgcolor: "rgba(45, 212, 191, 0.08)",
              },
            }}
          >
            View All Services
          </Button>
        </Stack>

        <Grid container spacing={3}>
          {DEPARTMENTS.map((dept) => (
            <Grid item xs={12} sm={6} md={4} key={dept.name}>
              <Departments item={dept} />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Clinical Commitment / Quote Section */}
      <Container maxWidth="lg" sx={{ mt: 9 }}>
        <Grid
          container
          sx={{
            borderRadius: "20px",
            overflow: "hidden",
            bgcolor: "#0b1825",
            border: "1px solid rgba(45, 212, 191, 0.2)",
          }}
        >
          <Grid item xs={12} md={5}>
            <Box
              component="img"
              src={h1_hero}
              alt="Senior Physician"
              sx={{
                width: "100%",
                height: { xs: 260, md: "100%" },
                minHeight: { md: 320 },
                objectFit: "cover",
                objectPosition: "top center",
                display: "block",
                filter: "brightness(0.85)",
              }}
            />
          </Grid>
          <Grid
            item
            xs={12}
            md={7}
            sx={{
              p: { xs: 3.5, md: 6 },
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="overline"
              sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em", mb: 1.5 }}
            >
              OUR CLINICAL PHILOSOPHY
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontStyle: "italic",
                fontWeight: 500,
                lineHeight: 1.6,
                color: "#e2e8f0",
                mb: 3,
              }}
            >
              “Preventive wellness, timely diagnostics, and compassionate clinical
              follow-up form the foundation of lifelong health. Care for your body
              today, and let our specialists support every step of your recovery.”
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar sx={{ bgcolor: "rgba(45, 212, 191, 0.16)", color: "#2dd4bf" }}>
                <HealingTwoToneIcon />
              </Avatar>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#f8fafc" }}>
                  Health Haven Medical Board
                </Typography>
                <Typography variant="body2" sx={{ color: "#94a3b8" }}>
                  Clinical Excellence & Patient Safety
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* Clinical Facilities Gallery */}
      <Container maxWidth="lg" sx={{ mt: 9 }}>
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            INFRASTRUCTURE & FACILITIES
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5 }}>
            Inside Health Haven Hospital
          </Typography>
        </Box>
        <Gallery />
      </Container>
    </Box>
  );
};

export default Homepage;

import React from "react";
import { Box, Button, Container, Grid, Stack, Typography } from "@mui/material";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import BiotechOutlinedIcon from "@mui/icons-material/BiotechOutlined";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { Link } from "react-router-dom";
import AboutImage from "./AboutImg";
import {
  DARK_BG,
  darkCardSx,
  primaryGradientBtnSx,
} from "../../theme/darkClinicalTheme";

const CORE_VALUES = [
  {
    icon: FavoriteBorderIcon,
    title: "Compassion",
    desc: "We treat every patient and family with empathy, dignity, and attentive support.",
    accent: "#fb7185",
  },
  {
    icon: VerifiedOutlinedIcon,
    title: "Excellence",
    desc: "Evidence-based clinical standards across consultations, diagnostics, and surgery.",
    accent: "#2dd4bf",
  },
  {
    icon: ShieldOutlinedIcon,
    title: "Integrity",
    desc: "Transparent billing, secure medical records, and ethical clinical practice.",
    accent: "#38bdf8",
  },
  {
    icon: GroupsOutlinedIcon,
    title: "Collaboration",
    desc: "Coordinated care across physicians, nursing teams, and hospital staff.",
    accent: "#a78bfa",
  },
  {
    icon: BiotechOutlinedIcon,
    title: "Innovation",
    desc: "Modern diagnostics, online video consultations, and digital health tracking.",
    accent: "#34d399",
  },
];

const AboutUs = () => {
  return (
    <Box sx={{ bgcolor: DARK_BG, color: "#f1f5f9", minHeight: "80vh", pb: 8 }}>
      <AboutImage />

      <Container maxWidth="lg" sx={{ mt: 6 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box sx={{ ...darkCardSx, p: 4, height: "100%" }}>
              <Typography
                variant="overline"
                sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.08em" }}
              >
                WHO WE ARE
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5, mb: 2 }}>
                Patient-First Digital Hospital Care
              </Typography>
              <Typography variant="body1" sx={{ color: "#94a3b8", lineHeight: 1.75, mb: 2 }}>
                Health Haven Hospital brings together experienced specialists,
                diagnostic laboratories, emergency response teams, and seamless
                digital workflows for patients and administrators alike.
              </Typography>
              <Typography variant="body1" sx={{ color: "#94a3b8", lineHeight: 1.75 }}>
                From online appointment scheduling and ambulance dispatch to
                video consultations and transparent digital invoicing, our
                platform ensures uninterrupted care.
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ ...darkCardSx, p: 4, height: "100%" }}>
              <Typography
                variant="overline"
                sx={{ color: "#38bdf8", fontWeight: 700, letterSpacing: "0.08em" }}
              >
                OUR MISSION
              </Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5, mb: 2 }}>
                Accessible, High-Precision Healthcare
              </Typography>
              <Typography variant="body1" sx={{ color: "#94a3b8", lineHeight: 1.75, mb: 3 }}>
                Our mission is to improve the health and well-being of our
                community by providing accessible, high-quality medical
                services, enhancing patient outcomes, and adopting innovative
                clinical technology to simplify care delivery.
              </Typography>
              <Stack direction="row" spacing={2} flexWrap="wrap">
                <Button
                  component={Link}
                  to="/doctor"
                  variant="contained"
                  sx={{ ...primaryGradientBtnSx, px: 3 }}
                >
                  Meet Our Doctors
                </Button>
                <Button
                  component={Link}
                  to="/services"
                  variant="outlined"
                  sx={{
                    borderRadius: "10px",
                    textTransform: "none",
                    fontWeight: 600,
                    color: "#e2e8f0",
                    borderColor: "rgba(56, 189, 248, 0.35)",
                  }}
                >
                  Explore Services
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        {/* Core Values */}
        <Box sx={{ mt: 7 }}>
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            OUR PRINCIPLES
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5, mb: 3 }}>
            Core Clinical Values
          </Typography>

          <Grid container spacing={3}>
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <Grid item xs={12} sm={6} md={4} key={val.title}>
                  <Box sx={{ ...darkCardSx, p: 3, height: "100%" }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: "12px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        bgcolor: "rgba(15, 34, 52, 0.9)",
                        border: `1px solid ${val.accent}44`,
                        color: val.accent,
                        mb: 2,
                      }}
                    >
                      <Icon />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc", mb: 1 }}>
                      {val.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "#94a3b8", lineHeight: 1.65 }}>
                      {val.desc}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Box>

        {/* Contact Callout */}
        <Box
          sx={{
            ...darkCardSx,
            mt: 7,
            p: { xs: 3, md: 4 },
            borderColor: "rgba(45, 212, 191, 0.28)",
          }}
        >
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#f8fafc", mb: 1 }}>
                Need Assistance or Have Questions?
              </Typography>
              <Typography variant="body2" sx={{ color: "#94a3b8", mb: 2 }}>
                Our friendly hospital care desk is available to help with
                appointments, departments, and patient inquiries.
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={3}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <PhoneIcon sx={{ fontSize: 18, color: "#2dd4bf" }} />
                  <Typography variant="body2" sx={{ color: "#e2e8f0" }}>
                    +91 7990743263
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <EmailIcon sx={{ fontSize: 18, color: "#38bdf8" }} />
                  <Typography variant="body2" sx={{ color: "#e2e8f0" }}>
                    neeljpatel25@gmail.com
                  </Typography>
                </Stack>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4} sx={{ textAlign: { md: "right" } }}>
              <Button
                component={Link}
                to="/contact"
                variant="contained"
                size="large"
                sx={{ ...primaryGradientBtnSx, px: 3.5 }}
              >
                Contact Us
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default AboutUs;

import React from "react";
import {
  Box,
  Container,
  Divider,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import HealingTwoToneIcon from "@mui/icons-material/HealingTwoTone";
import CallIcon from "@mui/icons-material/Call";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { Link } from "react-router-dom";

const PATIENT_LINKS = [
  { label: "Find a Doctor", to: "/doctor" },
  { label: "Medical Services", to: "/services" },
  { label: "Emergency Ambulance", to: "/ambulance-booking" },
  { label: "About Hospital", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const PORTAL_LINKS = [
  { label: "Patient Login", to: "/login" },
  { label: "Patient Sign Up", to: "/SignUp" },
  { label: "Doctor Login", to: "/doctorlogin" },
];

const SOCIAL_LINKS = [
  { label: "Facebook", icon: FacebookIcon, href: "#facebook" },
  { label: "LinkedIn", icon: LinkedInIcon, href: "#linkedin" },
  { label: "GitHub", icon: GitHubIcon, href: "#github" },
];

const linkSx = {
  color: "#94a3b8",
  textDecoration: "none",
  fontSize: "0.92rem",
  transition: "color 0.2s ease",
  "&:hover": {
    color: "#2dd4bf",
  },
};

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#040b12",
        color: "#cbd5e1",
        borderTop: "1px solid rgba(56, 189, 248, 0.16)",
        pt: 6,
        pb: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Brand & Direct Contact */}
          <Grid item xs={12} md={4}>
            <Stack direction="row" spacing={1.5} alignItems="center" mb={2}>
              <Box
                sx={{
                  width: 42,
                  height: 42,
                  borderRadius: "12px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  bgcolor: "rgba(45, 212, 191, 0.14)",
                  border: "1px solid rgba(45, 212, 191, 0.3)",
                  color: "#2dd4bf",
                }}
              >
                <HealingTwoToneIcon />
              </Box>
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 800, color: "#f8fafc", lineHeight: 1.2 }}
                >
                  Health Haven Hospital
                </Typography>
                <Typography variant="caption" sx={{ color: "#64748b" }}>
                  Clinical Care & Hospital Management
                </Typography>
              </Box>
            </Stack>

            <Typography
              variant="body2"
              sx={{ color: "#94a3b8", lineHeight: 1.7, mb: 2.5, maxWidth: 340 }}
            >
              Delivering specialist consultations, digital reports, online video
              care, and 24/7 emergency ambulance support.
            </Typography>

            <Stack spacing={1.25}>
              <Stack direction="row" spacing={1.25} alignItems="center">
                <LocationOnIcon sx={{ fontSize: 18, color: "#2dd4bf" }} />
                <Typography variant="body2" sx={{ color: "#cbd5e1" }}>
                  Science City, Ahmedabad, Gujarat
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1.25} alignItems="center">
                <EmailIcon sx={{ fontSize: 18, color: "#38bdf8" }} />
                <Box
                  component="a"
                  href="mailto:neeljpatel25@gmail.com"
                  sx={{
                    color: "#cbd5e1",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    "&:hover": { color: "#2dd4bf" },
                  }}
                >
                  neeljpatel25@gmail.com
                </Box>
              </Stack>

              <Stack direction="row" spacing={1.25} alignItems="center">
                <CallIcon sx={{ fontSize: 18, color: "#2dd4bf" }} />
                <Box
                  component="a"
                  href="tel:+917990743263"
                  sx={{
                    color: "#cbd5e1",
                    textDecoration: "none",
                    fontSize: "0.875rem",
                    "&:hover": { color: "#2dd4bf" },
                  }}
                >
                  +91 7990743263
                </Box>
              </Stack>
            </Stack>
          </Grid>

          {/* Patient Care Links */}
          <Grid item xs={6} md={3}>
            <Typography
              variant="subtitle2"
              sx={{
                color: "#f8fafc",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 2,
              }}
            >
              Hospital Services
            </Typography>
            <Stack spacing={1.25}>
              {PATIENT_LINKS.map((item) => (
                <Box
                  key={item.label}
                  component={Link}
                  to={item.to}
                  sx={linkSx}
                >
                  {item.label}
                </Box>
              ))}
            </Stack>
          </Grid>

          {/* Portal Links */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="subtitle2"
              sx={{
                color: "#f8fafc",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                mb: 2,
              }}
            >
              Portals
            </Typography>
            <Stack spacing={1.25}>
              {PORTAL_LINKS.map((item) => (
                <Box
                  key={item.label}
                  component={Link}
                  to={item.to}
                  sx={linkSx}
                >
                  {item.label}
                </Box>
              ))}
            </Stack>
          </Grid>

          {/* Emergency & Social */}
          <Grid item xs={12} md={3}>
            <Box
              sx={{
                p: 2.5,
                borderRadius: "14px",
                bgcolor: "#0b1825",
                border: "1px solid rgba(45, 212, 191, 0.22)",
                mb: 2.5,
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: "#2dd4bf",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                24/7 Emergency Desk
              </Typography>
              <Typography
                variant="h6"
                component="a"
                href="tel:+917990743263"
                sx={{
                  display: "block",
                  mt: 0.5,
                  color: "#f8fafc",
                  fontWeight: 800,
                  textDecoration: "none",
                  "&:hover": { color: "#2dd4bf" },
                }}
              >
                +91 7990743263
              </Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Direct ambulance & trauma support
              </Typography>
            </Box>

            <Stack direction="row" spacing={1.25}>
              {SOCIAL_LINKS.map(({ label, icon: Icon, href }) => (
                <IconButton
                  key={label}
                  component="a"
                  href={href}
                  aria-label={label}
                  sx={{
                    color: "#cbd5e1",
                    bgcolor: "#0b1825",
                    border: "1px solid rgba(148, 163, 184, 0.2)",
                    "&:hover": {
                      color: "#2dd4bf",
                      borderColor: "#2dd4bf",
                      bgcolor: "rgba(45, 212, 191, 0.1)",
                    },
                  }}
                >
                  <Icon fontSize="small" />
                </IconButton>
              ))}
            </Stack>
          </Grid>
        </Grid>

        <Divider
          sx={{ my: 3.5, borderColor: "rgba(148, 163, 184, 0.15)" }}
        />

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={1}
        >
          <Typography variant="body2" sx={{ color: "#64748b" }}>
            © {new Date().getFullYear()} Health Haven Hospital. All rights
            reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: "#64748b" }}>
            Support:{" "}
            <Box
              component="a"
              href="mailto:neeljpatel25@gmail.com"
              sx={{
                color: "#94a3b8",
                textDecoration: "none",
                "&:hover": { color: "#2dd4bf" },
              }}
            >
              neeljpatel25@gmail.com
            </Box>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;

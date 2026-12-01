import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  AccessTime,
  Email,
  LocalShipping,
  LocationOn,
  Phone,
  Send,
} from "@mui/icons-material";
import axios from "axios";
import { toast } from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

const CONTACT_CARDS = [
  {
    icon: Email,
    title: "Email Desk",
    detail: "neeljpatel25@gmail.com",
    subtext: "General & medical record inquiries",
    href: "mailto:neeljpatel25@gmail.com",
    accent: "#2dd4bf",
  },
  {
    icon: Phone,
    title: "24/7 Helpline",
    detail: "+91 7990743263",
    subtext: "Immediate assistance & triage",
    href: "tel:+917990743263",
    accent: "#38bdf8",
  },
  {
    icon: LocationOn,
    title: "Hospital Campus",
    detail: "Science City, Ahmedabad",
    subtext: "Gujarat, India",
    accent: "#a78bfa",
  },
];

const darkInputSx = {
  "& .MuiOutlinedInput-root": {
    color: "#f8fafc",
    bgcolor: "#061018",
    borderRadius: "10px",
    "& fieldset": {
      borderColor: "rgba(148, 163, 184, 0.25)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(56, 189, 248, 0.55)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#2dd4bf",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#94a3b8",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#2dd4bf",
  },
};

const ContactUsPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = { name, email, message, contact };
      const response = await axios.post(
        "http://localhost:5000/patient/patientmessage",
        data
      );
      if (response.status === 200) {
        toast.success(response.data.message);
        navigate("/");
      } else {
        toast.error(response.data.message || "Unable to send message");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to send message. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        bgcolor: "#061018",
        color: "#f1f5f9",
        minHeight: "80vh",
        pb: 8,
      }}
    >
      {/* Header Banner */}
      <Box
        sx={{
          background:
            "linear-gradient(135deg, #050d16 0%, #0a1929 55%, #0e2638 100%)",
          borderBottom: "1px solid rgba(56, 189, 248, 0.14)",
          py: { xs: 5, md: 7 },
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            24/7 PATIENT SUPPORT & INQUIRIES
          </Typography>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              color: "#f8fafc",
              mt: 0.5,
              mb: 1.5,
              fontSize: { xs: "2rem", md: "2.75rem" },
            }}
          >
            Contact Health Haven Hospital
          </Typography>
          <Typography
            variant="body1"
            sx={{ color: "#94a3b8", maxWidth: 640, lineHeight: 1.7 }}
          >
            Have a question about appointments, billing, diagnostics, or hospital
            services? Send a message directly to our care coordination desk or
            reach us by phone anytime.
          </Typography>
        </Container>
      </Box>

      {/* Contact Info Cards */}
      <Container maxWidth="lg" sx={{ mt: 5 }}>
        <Grid container spacing={3}>
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <Grid item xs={12} md={4} key={card.title}>
                <Box
                  component={card.href ? "a" : "div"}
                  href={card.href}
                  sx={{
                    display: "block",
                    textDecoration: "none",
                    p: 3,
                    boxSizing: "border-box",
                    height: "100%",
                    borderRadius: "16px",
                    bgcolor: "#0c1b2a",
                    border: "1px solid rgba(56, 189, 248, 0.16)",
                    transition: "border-color 0.25s ease, transform 0.25s ease",
                    "&:hover": {
                      borderColor: card.accent,
                      transform: "translateY(-3px)",
                    },
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: "12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "rgba(15, 34, 52, 0.9)",
                      border: `1px solid ${card.accent}44`,
                      color: card.accent,
                      mb: 2,
                    }}
                  >
                    <Icon />
                  </Box>
                  <Typography
                    variant="subtitle2"
                    sx={{ color: "#94a3b8", fontWeight: 600, mb: 0.5 }}
                  >
                    {card.title}
                  </Typography>
                  <Typography
                    variant="h6"
                    sx={{ color: "#f8fafc", fontWeight: 700, mb: 0.5 }}
                  >
                    {card.detail}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#64748b" }}>
                    {card.subtext}
                  </Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>

        {/* Main Content: Form + Map */}
        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={7}>
            <Box
              sx={{
                p: { xs: 3, sm: 4 },
                boxSizing: "border-box",
                height: "100%",
                borderRadius: "18px",
                bgcolor: "#0b1825",
                border: "1px solid rgba(56, 189, 248, 0.18)",
              }}
            >
              <Typography
                variant="h5"
                sx={{ fontWeight: 700, color: "#f8fafc", mb: 0.75 }}
              >
                Send Us a Message
              </Typography>
              <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
                Fill out the form below and our team will respond promptly.
              </Typography>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Full Name"
                      variant="outlined"
                      fullWidth
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      sx={darkInputSx}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      label="Email Address"
                      type="email"
                      variant="outlined"
                      fullWidth
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      sx={darkInputSx}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="Contact Number"
                      variant="outlined"
                      fullWidth
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      sx={darkInputSx}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      label="How can we help you?"
                      variant="outlined"
                      multiline
                      rows={4}
                      fullWidth
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      sx={darkInputSx}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      variant="contained"
                      type="submit"
                      size="large"
                      disabled={submitting}
                      endIcon={<Send />}
                      sx={{
                        px: 4,
                        py: 1.4,
                        borderRadius: "10px",
                        fontWeight: 700,
                        textTransform: "none",
                        background:
                          "linear-gradient(90deg, #0d9488 0%, #0284c7 100%)",
                        boxShadow: "0 10px 25px rgba(13, 148, 136, 0.3)",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #14b8a6 0%, #0ea5e9 100%)",
                        },
                      }}
                    >
                      {submitting ? "Sending..." : "Submit Inquiry"}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Box>
          </Grid>

          <Grid item xs={12} md={5}>
            <Stack spacing={3} sx={{ height: "100%" }}>
              <Box
                sx={{
                  borderRadius: "18px",
                  overflow: "hidden",
                  bgcolor: "#0b1825",
                  border: "1px solid rgba(56, 189, 248, 0.18)",
                  height: 300,
                }}
              >
                <iframe
                  title="Health Haven Hospital Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.058275629529!2d72.57136231502793!3d23.02250508494508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e84f180c8b2e9%3A0x2e8d2fa28e9b8e8a!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1727700000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, display: "block" }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </Box>

              <Box
                sx={{
                  p: 3,
                  borderRadius: "18px",
                  bgcolor: "#0b1825",
                  border: "1px solid rgba(45, 212, 191, 0.2)",
                  flexGrow: 1,
                }}
              >
                <Stack direction="row" spacing={1.25} alignItems="center" mb={1.5}>
                  <AccessTime sx={{ color: "#2dd4bf" }} />
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, color: "#f8fafc" }}
                  >
                    Care Hours & Emergency
                  </Typography>
                </Stack>
                <Typography
                  variant="body2"
                  sx={{ color: "#cbd5e1", mb: 0.75 }}
                >
                  • Emergency & Trauma ICU: <strong>Open 24/7</strong>
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ color: "#94a3b8", mb: 2.5 }}
                >
                  • Outpatient Consultations: Mon – Sat, 8:00 AM – 8:00 PM
                </Typography>
                <Button
                  component={Link}
                  to="/ambulance-booking"
                  variant="outlined"
                  fullWidth
                  startIcon={<LocalShipping />}
                  sx={{
                    py: 1.1,
                    borderRadius: "10px",
                    fontWeight: 700,
                    textTransform: "none",
                    color: "#fda4af",
                    borderColor: "rgba(244, 63, 94, 0.45)",
                    bgcolor: "rgba(244, 63, 94, 0.08)",
                    "&:hover": {
                      borderColor: "#fb7185",
                      bgcolor: "rgba(244, 63, 94, 0.16)",
                    },
                  }}
                >
                  Request Emergency Ambulance
                </Button>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ContactUsPage;

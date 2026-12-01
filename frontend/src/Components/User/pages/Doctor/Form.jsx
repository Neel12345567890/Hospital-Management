import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./Form.css";
import {
  DARK_BG,
  darkCardSx,
  darkInputSx,
  heroBannerSx,
  primaryGradientBtnSx,
} from "../../theme/darkClinicalTheme";

const AppointmentForm = () => {
  const [doctor, setDoctor] = useState();
  const { id } = useParams();
  const token = localStorage.getItem("jwt");

  const [appointmentData, setAppointmentData] = useState({
    doctor: id,
    disease: "",
    date: "",
  });

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/public/doctor/${id}`,
          { headers: { authorization: token } }
        );
        setDoctor(data.data);
      } catch (error) {
        toast.error(error?.response?.data?.message || error.message);
      }
    };
    fetchDoctor();
  }, [id, token]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setAppointmentData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const submithandler = async (event) => {
    event.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:5000/patient/appointment",
        { ...appointmentData, doctor: id },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
        }
      );
      toast.success(res.data.message);
      setAppointmentData({ doctor: id, disease: "", date: "" });
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <Box sx={{ bgcolor: DARK_BG, color: "#f1f5f9", minHeight: "80vh", pb: 8 }}>
      <Box sx={heroBannerSx}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            CONSULTATION BOOKING
          </Typography>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5 }}>
            Schedule Your Appointment
          </Typography>
        </Container>
      </Box>

      {doctor && (
        <Container maxWidth="lg" sx={{ mt: 5 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Box sx={{ ...darkCardSx, overflow: "hidden", height: "100%" }}>
                <Box
                  component="img"
                  src={doctor?.image}
                  alt={doctor?.name}
                  sx={{
                    width: "100%",
                    height: 300,
                    objectFit: "cover",
                    objectPosition: "top center",
                    display: "block",
                  }}
                />
                <Box sx={{ p: 3.5 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1.5}>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: "#f8fafc" }}>
                      {doctor?.name}
                    </Typography>
                    <Chip
                      label={`Fee: ₹${doctor?.ammount}`}
                      sx={{
                        bgcolor: "rgba(45, 212, 191, 0.16)",
                        color: "#2dd4bf",
                        fontWeight: 700,
                      }}
                    />
                  </Stack>

                  <Typography variant="body2" sx={{ color: "#94a3b8", mb: 2 }}>
                    {doctor?.desc}
                  </Typography>

                  <Divider sx={{ my: 2, borderColor: "rgba(148,163,184,0.15)" }} />

                  <Typography variant="body2" sx={{ color: "#cbd5e1", mb: 0.75 }}>
                    <strong>Email:</strong> {doctor?.email}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#cbd5e1", mb: 2 }}>
                    <strong>Phone:</strong> {doctor?.contact}
                  </Typography>

                  <Typography variant="subtitle2" sx={{ color: "#38bdf8", fontWeight: 700, mb: 1 }}>
                    Expertise
                  </Typography>
                  <Stack direction="row" flexWrap="wrap" gap={1} mb={2}>
                    {(doctor?.expertise || []).map((item) => (
                      <Chip
                        key={item}
                        label={item}
                        size="small"
                        sx={{ bgcolor: "rgba(56,189,248,0.12)", color: "#38bdf8" }}
                      />
                    ))}
                  </Stack>

                  {(doctor?.date || []).length > 0 && (
                    <>
                      <Typography variant="subtitle2" sx={{ color: "#2dd4bf", fontWeight: 700, mb: 1 }}>
                        Available Slots
                      </Typography>
                      <Stack direction="row" flexWrap="wrap" gap={1}>
                        {doctor.date.map((slot) => (
                          <Chip
                            key={slot}
                            label={slot}
                            size="small"
                            sx={{ bgcolor: "rgba(45,212,191,0.12)", color: "#2dd4bf" }}
                          />
                        ))}
                      </Stack>
                    </>
                  )}
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={6}>
              <Box sx={{ ...darkCardSx, p: { xs: 3, sm: 4 } }}>
                <Typography variant="h5" sx={{ fontWeight: 800, color: "#f8fafc", mb: 1 }}>
                  Appointment Details
                </Typography>
                <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
                  Describe your symptoms or condition and choose a preferred date.
                </Typography>

                <form onSubmit={submithandler}>
                  <Grid container spacing={2.5}>
                    <Grid item xs={12}>
                      <TextField
                        name="disease"
                        label="Symptoms / Disease"
                        value={appointmentData.disease}
                        onChange={handleChange}
                        fullWidth
                        required
                        sx={darkInputSx}
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <DatePicker
                        className="form-control"
                        selected={appointmentData.date}
                        onChange={(date) =>
                          setAppointmentData((prev) => ({ ...prev, date }))
                        }
                        placeholderText="Select appointment date"
                        minDate={new Date()}
                        required
                      />
                    </Grid>
                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        fullWidth
                        sx={{ ...primaryGradientBtnSx, py: 1.4 }}
                      >
                        Confirm Appointment
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </Box>
            </Grid>
          </Grid>
        </Container>
      )}
    </Box>
  );
};

export default AppointmentForm;

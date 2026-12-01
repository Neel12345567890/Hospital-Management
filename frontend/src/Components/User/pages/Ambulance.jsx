import React, { useState } from "react";
import {
  Box,
  Button,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  DARK_BG,
  darkCardSx,
  darkInputSx,
  heroBannerSx,
} from "../theme/darkClinicalTheme";

const darkSelectMenuProps = {
  PaperProps: {
    sx: {
      bgcolor: "#0b1825",
      color: "#f1f5f9",
      border: "1px solid rgba(56, 189, 248, 0.25)",
    },
  },
};

const AmbulanceBooking = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [bookingInfo, setBookingInfo] = useState({
    name: "",
    phoneNumber: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    emergencyType: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingInfo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await axios.post(
        "http://localhost:5000/patient/ambulance",
        bookingInfo
      );
      if (response.status === 200) {
        toast.success(response.data.message);
        navigate("/");
      } else {
        toast.error(response.data.message || "Unable to book ambulance");
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Failed to submit ambulance request. Please call +91 7990743263."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ bgcolor: DARK_BG, color: "#f1f5f9", minHeight: "80vh", pb: 8 }}>
      <Box sx={heroBannerSx}>
        <Container maxWidth="md">
          <Typography
            variant="overline"
            sx={{ color: "#fb7185", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            24/7 RAPID EMERGENCY DISPATCH
          </Typography>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              color: "#f8fafc",
              mt: 0.5,
              mb: 1.5,
              fontSize: { xs: "2rem", md: "2.65rem" },
            }}
          >
            Book an Emergency Ambulance
          </Typography>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems={{ xs: "flex-start", sm: "center" }}
          >
            <Typography variant="body1" sx={{ color: "#94a3b8" }}>
              Submit patient pickup details below for immediate dispatch, or
              call our emergency hotline directly:
            </Typography>
            <Button
              component="a"
              href="tel:+917990743263"
              variant="outlined"
              startIcon={<PhoneInTalkIcon />}
              sx={{
                whiteSpace: "nowrap",
                borderRadius: "10px",
                color: "#fda4af",
                borderColor: "rgba(244, 63, 94, 0.45)",
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              +91 7990743263
            </Button>
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Box sx={{ ...darkCardSx, p: { xs: 3, sm: 4 } }}>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={2.5}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Patient / Caller Name"
                  variant="outlined"
                  name="name"
                  value={bookingInfo.name}
                  onChange={handleChange}
                  required
                  sx={darkInputSx}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  name="phoneNumber"
                  value={bookingInfo.phoneNumber}
                  onChange={handleChange}
                  required
                  sx={darkInputSx}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Pickup Street Address"
                  variant="outlined"
                  name="address"
                  value={bookingInfo.address}
                  onChange={handleChange}
                  required
                  sx={darkInputSx}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="City"
                  variant="outlined"
                  name="city"
                  value={bookingInfo.city}
                  onChange={handleChange}
                  required
                  sx={darkInputSx}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="State"
                  variant="outlined"
                  name="state"
                  value={bookingInfo.state}
                  onChange={handleChange}
                  required
                  sx={darkInputSx}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="PIN / Zip Code"
                  variant="outlined"
                  name="zip"
                  value={bookingInfo.zip}
                  onChange={handleChange}
                  required
                  sx={darkInputSx}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth variant="outlined" required sx={darkInputSx}>
                  <InputLabel id="emergency-type-label">Emergency Type</InputLabel>
                  <Select
                    labelId="emergency-type-label"
                    label="Emergency Type"
                    name="emergencyType"
                    value={bookingInfo.emergencyType}
                    onChange={handleChange}
                    MenuProps={darkSelectMenuProps}
                  >
                    <MenuItem value="Accident">Accident / Trauma</MenuItem>
                    <MenuItem value="Medical Emergency">
                      Medical / Cardiac Emergency
                    </MenuItem>
                    <MenuItem value="Other">Other Urgent Transport</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  fullWidth
                  disabled={submitting}
                  startIcon={<LocalShippingIcon />}
                  sx={{
                    py: 1.5,
                    borderRadius: "10px",
                    fontWeight: 700,
                    textTransform: "none",
                    fontSize: "1rem",
                    background:
                      "linear-gradient(90deg, #e11d48 0%, #f43f5e 100%)",
                    boxShadow: "0 10px 25px rgba(225, 29, 72, 0.3)",
                    "&:hover": {
                      background:
                        "linear-gradient(90deg, #f43f5e 0%, #fb7185 100%)",
                    },
                  }}
                >
                  {submitting ? "Dispatching..." : "Request Ambulance Dispatch"}
                </Button>
              </Grid>
            </Grid>
          </form>
        </Box>
      </Container>
    </Box>
  );
};

export default AmbulanceBooking;

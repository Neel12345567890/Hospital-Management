import React from "react";
import {
  Avatar,
  Box,
  Button,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import MedicalInformationOutlinedIcon from "@mui/icons-material/MedicalInformationOutlined";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { Form, Formik, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import axios from "axios";
import {
  DARK_BG,
  darkCardSx,
  darkInputSx,
  primaryGradientBtnSx,
} from "../theme/darkClinicalTheme";

function DoctorLoginForm() {
  const navigate = useNavigate();

  const initialValues = {
    email: "",
    password: "",
  };

  const onSubmit = async (values) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/doctorsignin",
        values
      );
      if (response.status === 200) {
        localStorage.setItem("jwt", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));
        localStorage.setItem("is_doctor", response.data.user.is_doctor);
        if (response.data.user.is_doctor === true) {
          toast.success("Login successful");
          navigate("/");
          window.location.reload(true);
        }
      } else {
        toast.error("Login failed");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Invalid doctor credentials");
    }
  };

  const validationSchema = yup.object({
    email: yup.string().required("Email is required"),
    password: yup.string().required("Password is required"),
  });

  return (
    <Box
      sx={{
        bgcolor: DARK_BG,
        color: "#f1f5f9",
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        py: 6,
      }}
    >
      <Container maxWidth="xs">
        <Box sx={{ ...darkCardSx, p: { xs: 3, sm: 4 } }}>
          <Stack alignItems="center" mb={3}>
            <Avatar
              sx={{
                mb: 1.5,
                bgcolor: "rgba(56, 189, 248, 0.16)",
                color: "#38bdf8",
                border: "1px solid rgba(56, 189, 248, 0.35)",
              }}
            >
              <MedicalInformationOutlinedIcon />
            </Avatar>
            <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc" }}>
              Doctor Portal Login
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.5 }}>
              Access patient appointments and prescriptions
            </Typography>
          </Stack>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={onSubmit}
          >
            <Form>
              <Grid container spacing={2.5}>
                <Grid item xs={12}>
                  <Field
                    as={TextField}
                    type="email"
                    label="Doctor Email"
                    variant="outlined"
                    name="email"
                    fullWidth
                    sx={darkInputSx}
                  />
                  <Box sx={{ color: "#fda4af", fontSize: "0.8rem", mt: 0.5 }}>
                    <ErrorMessage name="email" />
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Field
                    as={TextField}
                    type="password"
                    label="Password"
                    variant="outlined"
                    name="password"
                    fullWidth
                    sx={darkInputSx}
                  />
                  <Box sx={{ color: "#fda4af", fontSize: "0.8rem", mt: 0.5 }}>
                    <ErrorMessage name="password" />
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    fullWidth
                    sx={{ ...primaryGradientBtnSx, py: 1.35 }}
                  >
                    Sign In as Doctor
                  </Button>
                </Grid>
              </Grid>
            </Form>
          </Formik>

          <Box
            mt={3}
            pt={2}
            textAlign="center"
            sx={{ borderTop: "1px solid rgba(148, 163, 184, 0.15)" }}
          >
            <Typography
              component={Link}
              to="/login"
              variant="body2"
              sx={{ color: "#2dd4bf", textDecoration: "none" }}
            >
              ← Switch to Patient Login
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default DoctorLoginForm;

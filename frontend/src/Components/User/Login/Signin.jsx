import React from "react";
import {
  Avatar,
  Box,
  Button,
  Container,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Field, Form, ErrorMessage } from "formik";
import * as yup from "yup";
import toast from "react-hot-toast";
import {
  DARK_BG,
  darkCardSx,
  darkInputSx,
  primaryGradientBtnSx,
} from "../theme/darkClinicalTheme";

function SignUpForm() {
  const navigate = useNavigate();

  const initialValues = {
    username: "",
    email: "",
    password: "",
    gender: "",
    age: "",
    location: "",
    phone: "",
  };

  const validationSchema = yup.object({
    username: yup.string().required("Username is required"),
    email: yup.string().email("Invalid email").required("Email is required"),
    password: yup
      .string()
      .required("Password is required")
      .min(8, "Password must be at least 8 characters"),
    gender: yup.string().required("Gender is required"),
    age: yup.string().required("Age is required"),
    location: yup.string().required("Location is required"),
    phone: yup.string().required("Phone is required"),
  });

  const onSubmit = async (values) => {
    try {
      await axios.post("http://localhost:5000/signup", values);
      toast.success("Account created! Please log in.");
      navigate("/login");
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "An error occurred during signup."
      );
    }
  };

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
      <Container component="main" maxWidth="sm">
        <Box sx={{ ...darkCardSx, p: { xs: 3, sm: 4.5 } }}>
          <Stack alignItems="center" mb={3}>
            <Avatar
              sx={{
                mb: 1.5,
                bgcolor: "rgba(56, 189, 248, 0.16)",
                color: "#38bdf8",
                border: "1px solid rgba(56, 189, 248, 0.35)",
              }}
            >
              <PersonAddAlt1OutlinedIcon />
            </Avatar>
            <Typography component="h1" variant="h4" sx={{ fontWeight: 800, color: "#f8fafc" }}>
              Patient Registration
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.5 }}>
              Create your Health Haven patient account
            </Typography>
          </Stack>

          <Formik
            validationSchema={validationSchema}
            initialValues={initialValues}
            onSubmit={onSubmit}
          >
            <Form>
              <Grid container spacing={2.25}>
                <Grid item xs={12} sm={6}>
                  <Field
                    as={TextField}
                    type="text"
                    label="Username"
                    variant="outlined"
                    name="username"
                    fullWidth
                    sx={darkInputSx}
                  />
                  <Box sx={{ color: "#fda4af", fontSize: "0.8rem", mt: 0.5 }}>
                    <ErrorMessage name="username" />
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Field
                    as={TextField}
                    type="email"
                    label="Email"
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
                  <FormControl component="fieldset">
                    <FormLabel
                      id="gender-label"
                      sx={{ color: "#94a3b8", "&.Mui-focused": { color: "#2dd4bf" } }}
                    >
                      Gender
                    </FormLabel>
                    <Field
                      name="gender"
                      as={RadioGroup}
                      row
                      aria-labelledby="gender-label"
                    >
                      {["female", "male", "other"].map((g) => (
                        <FormControlLabel
                          key={g}
                          value={g}
                          control={
                            <Radio
                              sx={{
                                color: "#64748b",
                                "&.Mui-checked": { color: "#2dd4bf" },
                              }}
                            />
                          }
                          label={g.charAt(0).toUpperCase() + g.slice(1)}
                          sx={{ color: "#e2e8f0" }}
                        />
                      ))}
                    </Field>
                  </FormControl>
                  <Box sx={{ color: "#fda4af", fontSize: "0.8rem" }}>
                    <ErrorMessage name="gender" />
                  </Box>
                </Grid>

                <Grid item xs={12} sm={4}>
                  <Field
                    as={TextField}
                    type="text"
                    label="Age"
                    variant="outlined"
                    name="age"
                    fullWidth
                    sx={darkInputSx}
                  />
                  <Box sx={{ color: "#fda4af", fontSize: "0.8rem", mt: 0.5 }}>
                    <ErrorMessage name="age" />
                  </Box>
                </Grid>

                <Grid item xs={12} sm={8}>
                  <Field
                    as={TextField}
                    type="text"
                    label="Phone"
                    variant="outlined"
                    name="phone"
                    fullWidth
                    sx={darkInputSx}
                  />
                  <Box sx={{ color: "#fda4af", fontSize: "0.8rem", mt: 0.5 }}>
                    <ErrorMessage name="phone" />
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Field
                    as={TextField}
                    type="text"
                    label="Location / City"
                    variant="outlined"
                    name="location"
                    fullWidth
                    sx={darkInputSx}
                  />
                  <Box sx={{ color: "#fda4af", fontSize: "0.8rem", mt: 0.5 }}>
                    <ErrorMessage name="location" />
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    size="large"
                    sx={{ ...primaryGradientBtnSx, mt: 1, py: 1.4 }}
                  >
                    Create Account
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
            <Typography variant="body2" sx={{ color: "#94a3b8" }}>
              Already registered?{" "}
              <Box
                component={Link}
                to="/login"
                sx={{ color: "#2dd4bf", textDecoration: "none", fontWeight: 600 }}
              >
                Sign in here
              </Box>
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default SignUpForm;

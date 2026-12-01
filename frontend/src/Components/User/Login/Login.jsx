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
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginAsync } from "../slices/Loginslice";
import { Form, Formik, Field, ErrorMessage } from "formik";
import * as yup from "yup";
import {
  DARK_BG,
  darkCardSx,
  darkInputSx,
  primaryGradientBtnSx,
} from "../theme/darkClinicalTheme";

function LoginForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const initialValues = {
    username: "",
    password: "",
  };

  const onSubmit = async (values) => {
    try {
      const data = await dispatch(loginAsync(values));

      if (data.meta.requestStatus === "rejected") {
        toast.error(data.payload?.message || "Invalid credentials");
        return;
      }

      const token = localStorage.getItem("jwt");
      const is_admin = localStorage.getItem("is_admin");
      if (token && is_admin === "false") {
        navigate("/");
        window.location.reload(true);
        toast.success("Login successful");
      }
      if (token && is_admin === "true") {
        navigate("/");
        window.location.reload(true);
        toast.success("Admin login successful");
      }
    } catch (error) {
      toast.error(error?.message || "Login failed");
    }
  };

  const validationSchema = yup.object({
    username: yup.string().required("Username is required"),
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
                bgcolor: "rgba(45, 212, 191, 0.16)",
                color: "#2dd4bf",
                border: "1px solid rgba(45, 212, 191, 0.35)",
              }}
            >
              <LockOutlinedIcon />
            </Avatar>
            <Typography variant="h4" sx={{ fontWeight: 800, color: "#f8fafc" }}>
              Patient & Admin Login
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.5 }}>
              Sign in to manage appointments and reports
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
                    Sign In
                  </Button>
                </Grid>
              </Grid>
            </Form>
          </Formik>

          <Stack
            direction="row"
            justifyContent="space-between"
            mt={3}
            pt={2}
            sx={{ borderTop: "1px solid rgba(148, 163, 184, 0.15)" }}
          >
            <Typography
              component={Link}
              to="/SignUp"
              variant="body2"
              sx={{ color: "#2dd4bf", textDecoration: "none" }}
            >
              Create account
            </Typography>
            <Typography
              component={Link}
              to="/doctorlogin"
              variant="body2"
              sx={{ color: "#38bdf8", textDecoration: "none" }}
            >
              Doctor portal →
            </Typography>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}

export default LoginForm;

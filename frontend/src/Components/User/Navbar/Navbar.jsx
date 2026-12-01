import React, { useState } from "react";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../slices/Loginslice";
import logo from "../assets/logo.png";
import Drawor from "./Drawor";

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Doctors", to: "/doctor" },
  { label: "Services", to: "/services" },
  { label: "Ambulance", to: "/ambulance-booking" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const darkMenuPaperSx = {
  bgcolor: "#0b1825",
  color: "#f1f5f9",
  border: "1px solid rgba(56, 189, 248, 0.2)",
  borderRadius: "10px",
  mt: 1,
  "& .MuiMenuItem-root": {
    fontSize: "0.9rem",
    "&:hover": {
      bgcolor: "rgba(45, 212, 191, 0.12)",
      color: "#2dd4bf",
    },
  },
};

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const item = localStorage.getItem("jwt");
  const is_admin = localStorage.getItem("is_admin");

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    dispatch(logout());
    navigate("/");
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        bgcolor: "rgba(5, 13, 22, 0.94)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(56, 189, 248, 0.16)",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between", py: 0.75 }}>
          <Stack
            component={Link}
            to="/"
            direction="row"
            spacing={1.25}
            alignItems="center"
            sx={{ textDecoration: "none" }}
          >
            <Box
              component="img"
              src={logo}
              alt="Health Haven logo"
              sx={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                objectFit: "cover",
                border: "1px solid rgba(45, 212, 191, 0.35)",
              }}
            />
            <Box>
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: 800,
                  color: "#f8fafc",
                  lineHeight: 1.15,
                  letterSpacing: "0.02em",
                }}
              >
                Health Haven
              </Typography>
              <Typography
                variant="caption"
                sx={{ color: "#2dd4bf", fontWeight: 600, display: "block" }}
              >
                Hospital & Care
              </Typography>
            </Box>
          </Stack>

          {isMobile ? (
            <Drawor />
          ) : (
            <>
              <Stack direction="row" spacing={0.5} alignItems="center">
                {NAV_LINKS.map((link) => (
                  <Button
                    key={link.to}
                    component={NavLink}
                    to={link.to}
                    end={link.to === "/"}
                    sx={{
                      color: "#cbd5e1",
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: "0.92rem",
                      px: 1.5,
                      py: 0.85,
                      borderRadius: "8px",
                      "&:hover": {
                        color: "#ffffff",
                        bgcolor: "rgba(56, 189, 248, 0.08)",
                      },
                      "&.active": {
                        color: "#2dd4bf",
                        bgcolor: "rgba(45, 212, 191, 0.12)",
                      },
                    }}
                  >
                    {link.label}
                  </Button>
                ))}
              </Stack>

              <Box>
                {item && is_admin === "false" ? (
                  <>
                    <Tooltip title={localStorage.getItem("user") || "Account"}>
                      <Button
                        id="user-menu-button"
                        aria-controls={open ? "user-menu" : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? "true" : undefined}
                        onClick={handleClick}
                        endIcon={<KeyboardArrowDownIcon sx={{ color: "#94a3b8" }} />}
                        sx={{ textTransform: "none", color: "#f8fafc" }}
                      >
                        <Avatar
                          sx={{
                            width: 34,
                            height: 34,
                            bgcolor: "rgba(45, 212, 191, 0.2)",
                            color: "#2dd4bf",
                            border: "1px solid rgba(45, 212, 191, 0.4)",
                          }}
                        />
                      </Button>
                    </Tooltip>

                    <Menu
                      id="user-menu"
                      anchorEl={anchorEl}
                      open={open}
                      onClose={handleClose}
                      PaperProps={{ sx: darkMenuPaperSx }}
                    >
                      <MenuItem
                        component={NavLink}
                        to="/appointment"
                        onClick={handleClose}
                      >
                        My Appointments
                      </MenuItem>
                      <MenuItem
                        component={NavLink}
                        to="/userprofile"
                        onClick={handleClose}
                      >
                        My Profile
                      </MenuItem>
                      <MenuItem onClick={handleLogout}>Logout</MenuItem>
                    </Menu>
                  </>
                ) : (
                  <Stack direction="row" spacing={1.25} alignItems="center">
                    <Button
                      id="login-menu-button"
                      aria-controls={open ? "login-menu" : undefined}
                      aria-haspopup="true"
                      aria-expanded={open ? "true" : undefined}
                      onClick={handleClick}
                      variant="outlined"
                      endIcon={<KeyboardArrowDownIcon />}
                      sx={{
                        textTransform: "none",
                        fontWeight: 600,
                        borderRadius: "8px",
                        color: "#e2e8f0",
                        borderColor: "rgba(148, 163, 184, 0.35)",
                        "&:hover": {
                          borderColor: "#38bdf8",
                          color: "#ffffff",
                          bgcolor: "rgba(56, 189, 248, 0.08)",
                        },
                      }}
                    >
                      Login
                    </Button>
                    <Menu
                      id="login-menu"
                      anchorEl={anchorEl}
                      open={open}
                      onClose={handleClose}
                      PaperProps={{ sx: darkMenuPaperSx }}
                    >
                      <MenuItem
                        component={NavLink}
                        to="/login"
                        onClick={handleClose}
                      >
                        Patient Login
                      </MenuItem>
                      <MenuItem
                        component={NavLink}
                        to="/doctorlogin"
                        onClick={handleClose}
                      >
                        Doctor Login
                      </MenuItem>
                    </Menu>

                    <Button
                      variant="contained"
                      component={Link}
                      to="/SignUp"
                      sx={{
                        textTransform: "none",
                        fontWeight: 700,
                        borderRadius: "8px",
                        px: 2.25,
                        background:
                          "linear-gradient(90deg, #0d9488 0%, #0284c7 100%)",
                        "&:hover": {
                          background:
                            "linear-gradient(90deg, #14b8a6 0%, #0ea5e9 100%)",
                        },
                      }}
                    >
                      Sign Up
                    </Button>
                  </Stack>
                )}
              </Box>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;

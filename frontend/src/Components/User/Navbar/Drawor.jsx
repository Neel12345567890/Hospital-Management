import React, { useState } from "react";
import {
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../slices/Loginslice";

const DRAWER_LINKS = [
  { label: "Home", to: "/" },
  { label: "Doctors", to: "/doctor" },
  { label: "Services", to: "/services" },
  { label: "Ambulance", to: "/ambulance-booking" },
  { label: "About Us", to: "/about" },
  { label: "Contact Us", to: "/contact" },
];

const Drawor = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const token = localStorage.getItem("jwt");
  const is_admin = localStorage.getItem("is_admin");

  const closeDrawer = () => setOpen(false);

  const handleLogout = () => {
    closeDrawer();
    dispatch(logout());
    navigate("/");
  };

  return (
    <>
      <Drawer
        anchor="right"
        open={open}
        onClose={closeDrawer}
        PaperProps={{
          sx: {
            width: 260,
            bgcolor: "#061018",
            color: "#f1f5f9",
            borderLeft: "1px solid rgba(56, 189, 248, 0.18)",
          },
        }}
      >
        <Box sx={{ px: 2.5, py: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 800, color: "#2dd4bf" }}>
            Health Haven
          </Typography>
          <Typography variant="caption" sx={{ color: "#94a3b8" }}>
            Navigation Menu
          </Typography>
        </Box>
        <Divider sx={{ borderColor: "rgba(148, 163, 184, 0.16)" }} />

        <List>
          {DRAWER_LINKS.map((item) => (
            <ListItemButton
              key={item.to}
              component={Link}
              to={item.to}
              onClick={closeDrawer}
              sx={{
                "&:hover": {
                  bgcolor: "rgba(45, 212, 191, 0.1)",
                  color: "#2dd4bf",
                },
              }}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>

        <Divider sx={{ borderColor: "rgba(148, 163, 184, 0.16)" }} />

        <List>
          {token && is_admin === "false" ? (
            <>
              <ListItemButton component={Link} to="/appointment" onClick={closeDrawer}>
                <ListItemText primary="My Appointments" />
              </ListItemButton>
              <ListItemButton component={Link} to="/userprofile" onClick={closeDrawer}>
                <ListItemText primary="My Profile" />
              </ListItemButton>
              <ListItemButton onClick={handleLogout}>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </>
          ) : (
            <>
              <ListItemButton component={Link} to="/login" onClick={closeDrawer}>
                <ListItemText primary="Patient Login" />
              </ListItemButton>
              <ListItemButton component={Link} to="/doctorlogin" onClick={closeDrawer}>
                <ListItemText primary="Doctor Login" />
              </ListItemButton>
              <ListItemButton
                component={Link}
                to="/SignUp"
                onClick={closeDrawer}
                sx={{ color: "#2dd4bf" }}
              >
                <ListItemText primary="Sign Up" />
              </ListItemButton>
            </>
          )}
        </List>
      </Drawer>

      <IconButton
        aria-label="open navigation menu"
        sx={{
          color: "#f8fafc",
          border: "1px solid rgba(148, 163, 184, 0.25)",
          borderRadius: "8px",
          ml: "auto",
        }}
        onClick={() => setOpen(true)}
      >
        <MenuIcon />
      </IconButton>
    </>
  );
};

export default Drawor;

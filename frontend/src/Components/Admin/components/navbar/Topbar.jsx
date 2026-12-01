import React, { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Menu,
  MenuItem,
  Stack,
  Typography,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useLocation, useNavigate } from "react-router-dom";

const ROUTE_TITLES = {
  "/": "Doctors Directory",
  "/users": "Patient Appointments",
  "/enquery": "Patient Enquiries",
  "/ambulance": "Ambulance Requests",
  "/adddoctor": "Register New Doctor",
  "/chat": "Staff & Patient Chat",
};

const Topbar = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();
  const location = useLocation();

  const currentTitle =
    ROUTE_TITLES[location.pathname.toLowerCase()] ||
    (location.pathname.startsWith("/report") ? "Medical Report" : "Admin Console");

  const username = localStorage.getItem("user") || "admin";

  const handleLogout = () => {
    setAnchorEl(null);
    localStorage.clear();
    navigate("/");
    window.location.reload(true);
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: { xs: 2, md: 3.5 },
        py: 1.75,
        bgcolor: "#050d16",
        borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
      }}
    >
      <Stack direction="row" spacing={1.5} alignItems="center">
        <Typography variant="h4" sx={{ color: "#f8fafc", fontWeight: 700 }}>
          {currentTitle}
        </Typography>
        <Chip
          label="Admin"
          size="small"
          sx={{
            height: 22,
            bgcolor: "rgba(45, 212, 191, 0.12)",
            color: "#2dd4bf",
            border: "1px solid rgba(45, 212, 191, 0.28)",
            fontWeight: 600,
            fontSize: "0.72rem",
          }}
        />
      </Stack>

      <Box>
        <Button
          onClick={(e) => setAnchorEl(e.currentTarget)}
          endIcon={<KeyboardArrowDownIcon sx={{ color: "#94a3b8" }} />}
          sx={{
            textTransform: "none",
            color: "#e2e8f0",
            borderRadius: "8px",
            px: 1.25,
            "&:hover": { bgcolor: "rgba(148, 163, 184, 0.1)" },
          }}
        >
          <Avatar
            sx={{
              width: 28,
              height: 28,
              mr: 1,
              fontSize: "0.8rem",
              fontWeight: 700,
              bgcolor: "#0d9488",
              color: "#ffffff",
            }}
          >
            {username.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {username}
          </Typography>
        </Button>

        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={() => setAnchorEl(null)}
          PaperProps={{
            sx: {
              bgcolor: "#0b1825",
              color: "#f1f5f9",
              border: "1px solid rgba(148, 163, 184, 0.2)",
              borderRadius: "10px",
              mt: 0.75,
            },
          }}
        >
          <MenuItem
            onClick={handleLogout}
            sx={{
              gap: 1,
              fontSize: "0.875rem",
              color: "#fda4af",
              "&:hover": { bgcolor: "rgba(244, 63, 94, 0.12)" },
            }}
          >
            <LogoutIcon fontSize="small" />
            Logout
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default Topbar;

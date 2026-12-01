import React, { useEffect, useState } from "react";
import { ProSidebar, Menu, MenuItem } from "react-pro-sidebar";
import { Box, IconButton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import "react-pro-sidebar/dist/css/styles.css";
import MedicalServicesOutlinedIcon from "@mui/icons-material/MedicalServicesOutlined";
import EventNoteOutlinedIcon from "@mui/icons-material/EventNoteOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import MenuOutlinedIcon from "@mui/icons-material/MenuOutlined";
import HealingTwoToneIcon from "@mui/icons-material/HealingTwoTone";

const MENU_ITEMS = [
  { title: "Doctors", to: "/", icon: <MedicalServicesOutlinedIcon fontSize="small" /> },
  { title: "Appointments", to: "/users", icon: <EventNoteOutlinedIcon fontSize="small" /> },
  { title: "Enquiries", to: "/enquery", icon: <MailOutlineIcon fontSize="small" /> },
  { title: "Ambulance", to: "/ambulance", icon: <LocalShippingOutlinedIcon fontSize="small" /> },
  { title: "Add Doctor", to: "/AddDoctor", icon: <PersonAddAlt1OutlinedIcon fontSize="small" /> },
  { title: "Messages", to: "/chat", icon: <ChatBubbleOutlineIcon fontSize="small" /> },
];

const Sidebar1 = () => {
  const theme = useTheme();
  const isNarrow = useMediaQuery(theme.breakpoints.down("md"));
  const [isCollapsed, setIsCollapsed] = useState(isNarrow);
  const location = useLocation();

  useEffect(() => {
    setIsCollapsed(isNarrow);
  }, [isNarrow]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        borderRight: "1px solid rgba(148, 163, 184, 0.14)",
        "& .pro-sidebar": {
          height: "100%",
        },
        "& .pro-sidebar-inner": {
          background: "#050d16 !important",
        },
        "& .pro-icon-wrapper": {
          backgroundColor: "transparent !important",
        },
        "& .pro-inner-item": {
          padding: "8px 20px !important",
          margin: "2px 10px !important",
          borderRadius: "8px !important",
          color: "#94a3b8 !important",
        },
        "& .pro-inner-item:hover": {
          color: "#f8fafc !important",
          backgroundColor: "rgba(56, 189, 248, 0.08) !important",
        },
        "& .pro-menu-item.active .pro-inner-item": {
          color: "#2dd4bf !important",
          backgroundColor: "rgba(45, 212, 191, 0.12) !important",
          fontWeight: 600,
        },
      }}
    >
      <ProSidebar collapsed={isCollapsed}>
        <Menu iconShape="square">
          <MenuItem
            onClick={() => setIsCollapsed(!isCollapsed)}
            icon={isCollapsed ? <MenuOutlinedIcon sx={{ color: "#cbd5e1" }} /> : undefined}
            style={{ margin: "10px 0 18px 0" }}
          >
            {!isCollapsed && (
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
              >
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      bgcolor: "rgba(45, 212, 191, 0.14)",
                      color: "#2dd4bf",
                    }}
                  >
                    <HealingTwoToneIcon fontSize="small" />
                  </Box>
                  <Box>
                    <Typography
                      variant="subtitle2"
                      sx={{ color: "#f8fafc", fontWeight: 700, lineHeight: 1.1 }}
                    >
                      Health Haven
                    </Typography>
                    <Typography variant="caption" sx={{ color: "#64748b" }}>
                      Admin Console
                    </Typography>
                  </Box>
                </Stack>
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsCollapsed(!isCollapsed);
                  }}
                  sx={{ color: "#94a3b8" }}
                >
                  <MenuOutlinedIcon fontSize="small" />
                </IconButton>
              </Box>
            )}
          </MenuItem>

          <Box>
            {MENU_ITEMS.map((item) => {
              const isActive =
                item.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.toLowerCase() === item.to.toLowerCase();

              return (
                <MenuItem
                  key={item.to}
                  active={isActive}
                  icon={item.icon}
                >
                  <Typography variant="body2" sx={{ fontWeight: isActive ? 600 : 500 }}>
                    {item.title}
                  </Typography>
                  <Link to={item.to} />
                </MenuItem>
              );
            })}
          </Box>
        </Menu>
      </ProSidebar>
    </Box>
  );
};

export default Sidebar1;

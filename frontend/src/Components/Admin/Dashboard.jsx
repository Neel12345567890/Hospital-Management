import React from "react";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { Route, Routes } from "react-router-dom";
import Topbar from "./components/navbar/Topbar";
import Sidebar1 from "./components/navbar/Sidebar";
import { ColorModeContext, useMode } from "./theme";
import Doctors from "./components/Doctors";
import Users from "./components/Users";
import Enquery from "./components/Enquiry";
import Ambulance from "./components/Ambulance";
import Report from "./components/Report";
import AddDoctor from "./components/AddDoctor";
import ChatDashboard from "./components/chat/ChatDashboard";

const Dashboard = () => {
  const [theme, colorMode] = useMode();

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            display: "flex",
            minHeight: "100vh",
            bgcolor: "background.default",
            color: "text.primary",
          }}
        >
          <Sidebar1 />

          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              flex: 1,
              minWidth: 0,
            }}
          >
            <Topbar />
            <Box
              component="main"
              sx={{
                flex: 1,
                p: { xs: 2, md: 3.5 },
              }}
            >
              <Routes>
                <Route path="/" element={<Doctors />} />
                <Route path="/users" element={<Users />} />
                <Route path="/enquery" element={<Enquery />} />
                <Route path="/ambulance" element={<Ambulance />} />
                <Route path="/report/:id" element={<Report />} />
                <Route path="/AddDoctor" element={<AddDoctor />} />
                <Route path="/chat" element={<ChatDashboard />} />
              </Routes>
            </Box>
          </Box>
        </Box>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default Dashboard;

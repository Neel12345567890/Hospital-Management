import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import {
  DARK_BG,
  darkCardSx,
  primaryGradientBtnSx,
} from "../theme/darkClinicalTheme";

const PagenotFound = () => {
  return (
    <Box
      sx={{
        bgcolor: DARK_BG,
        color: "#f1f5f9",
        minHeight: "75vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ ...darkCardSx, p: 5, textAlign: "center" }}>
          <Typography
            variant="h2"
            sx={{ fontWeight: 800, color: "#2dd4bf", mb: 1 }}
          >
            404
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: 700, mb: 1.5 }}>
            Page Not Found
          </Typography>
          <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
            The page you requested does not exist or may have been moved.
          </Typography>
          <Button
            component={Link}
            to="/"
            variant="contained"
            sx={{ ...primaryGradientBtnSx, px: 3.5 }}
          >
            Return to Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default PagenotFound;

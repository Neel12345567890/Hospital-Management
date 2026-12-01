import React from "react";
import { Box, Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Departments({ item }) {
  const IconComponent = item.icon;

  return (
    <Card
      sx={{
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        bgcolor: "#0c1b2a",
        color: "#f1f5f9",
        borderRadius: "16px",
        border: "1px solid rgba(56, 189, 248, 0.16)",
        transition: "transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: "rgba(45, 212, 191, 0.5)",
          boxShadow: "0 14px 32px rgba(0, 0, 0, 0.4)",
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {IconComponent && (
          <Box
            sx={{
              width: 46,
              height: 46,
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(20, 184, 166, 0.14)",
              color: "#2dd4bf",
              mb: 2,
            }}
          >
            <IconComponent />
          </Box>
        )}
        <Typography
          variant="h6"
          sx={{ fontWeight: 700, mb: 1, color: "#f8fafc", fontSize: "1.1rem" }}
        >
          {item.name}
        </Typography>
        {item.description && (
          <Typography variant="body2" sx={{ color: "#94a3b8", lineHeight: 1.6 }}>
            {item.description}
          </Typography>
        )}
      </CardContent>
      <CardActions sx={{ px: 3, pb: 2.5, pt: 0 }}>
        <Button
          component={Link}
          to={item.to || "/doctor"}
          size="small"
          endIcon={<ArrowForwardIcon fontSize="small" />}
          sx={{
            color: "#38bdf8",
            textTransform: "none",
            fontWeight: 600,
            px: 0,
            "&:hover": {
              bgcolor: "transparent",
              color: "#2dd4bf",
            },
          }}
        >
          Find Specialists
        </Button>
      </CardActions>
    </Card>
  );
}

import React from "react";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { Link } from "react-router-dom";
import { darkCardSx, primaryGradientBtnSx } from "../../theme/darkClinicalTheme";

export default function DoctorCard({ item }) {
  const { expertise = [], name, image, desc, ammount, _id } = item;

  return (
    <Card
      sx={{
        ...darkCardSx,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        transition: "transform 0.25s ease, border-color 0.25s ease",
        "&:hover": {
          transform: "translateY(-4px)",
          borderColor: "#2dd4bf",
        },
      }}
    >
      <Box>
        <CardMedia
          component="img"
          height="220"
          image={image}
          alt={name}
          sx={{ objectFit: "cover", objectPosition: "top center" }}
        />
        <CardContent sx={{ p: 2.75 }}>
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="flex-start"
            spacing={1}
            mb={1}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#f8fafc" }}>
              {name}
            </Typography>
            {ammount && (
              <Chip
                label={`₹${ammount}`}
                size="small"
                sx={{
                  bgcolor: "rgba(45, 212, 191, 0.14)",
                  color: "#2dd4bf",
                  fontWeight: 700,
                }}
              />
            )}
          </Stack>

          {expertise.length > 0 && (
            <Stack direction="row" flexWrap="wrap" gap={0.75} mb={1.5}>
              {expertise.map((spec) => (
                <Chip
                  key={spec}
                  label={spec}
                  size="small"
                  sx={{
                    bgcolor: "rgba(56, 189, 248, 0.12)",
                    color: "#38bdf8",
                    fontSize: "0.75rem",
                  }}
                />
              ))}
            </Stack>
          )}

          <Typography variant="body2" sx={{ color: "#94a3b8", lineHeight: 1.6 }}>
            {desc || "Specialist consultant at Health Haven Hospital."}
          </Typography>
        </CardContent>
      </Box>

      <CardActions sx={{ px: 2.75, pb: 2.5, pt: 0 }}>
        <Button
          component={Link}
          to={`/form/${_id}`}
          variant="contained"
          fullWidth
          startIcon={<CalendarMonthIcon />}
          sx={{ ...primaryGradientBtnSx, py: 1 }}
        >
          Book Appointment
        </Button>
      </CardActions>
    </Card>
  );
}

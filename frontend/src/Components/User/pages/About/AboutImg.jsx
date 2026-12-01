import React, { useEffect, useState } from "react";
import { Box, Container, Grid, Typography } from "@mui/material";
import doctorGroup from "./doctor-group.png";
import heroImg from "../../assets/h1_hero.png";

const images = [doctorGroup, heroImg];

const AboutImage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: { xs: 280, md: 360 },
        display: "flex",
        alignItems: "center",
        backgroundImage: `linear-gradient(120deg, rgba(5,13,22,0.92) 0%, rgba(10,25,41,0.78) 60%, rgba(14,38,56,0.7) 100%), url(${images[currentIndex]})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderBottom: "1px solid rgba(56, 189, 248, 0.16)",
        transition: "background-image 0.6s ease",
      }}
    >
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container>
          <Grid item xs={12} md={8}>
            <Typography
              variant="overline"
              sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
            >
              ABOUT HEALTH HAVEN HOSPITAL
            </Typography>
            <Typography
              variant="h3"
              component="h1"
              sx={{
                color: "#f8fafc",
                fontWeight: 800,
                mt: 0.5,
                mb: 1.5,
                fontSize: { xs: "2rem", md: "2.75rem" },
              }}
            >
              Compassionate Care Powered by Modern Clinical Systems
            </Typography>
            <Typography
              variant="body1"
              sx={{ color: "#cbd5e1", maxWidth: 620, lineHeight: 1.7 }}
            >
              Streamlining hospital operations, connecting patients with
              specialists, and delivering transparent digital healthcare across
              every department.
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default AboutImage;

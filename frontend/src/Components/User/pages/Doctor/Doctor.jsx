import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import DoctorCard from "./Doctorcard";
import Loading from "../../Loading";
import { getdoctor } from "../../slices/getDoctor";
import {
  DARK_BG,
  darkCardSx,
  darkInputSx,
  heroBannerSx,
  primaryGradientBtnSx,
} from "../../theme/darkClinicalTheme";

const Doctor = () => {
  const dispatch = useDispatch();
  const { doctor, isLoading } = useSelector((state) => state.doctor);
  const [query, setQuery] = useState("");

  useEffect(() => {
    dispatch(getdoctor());
  }, [dispatch]);

  const doctorsList = doctor?.doctors || [];
  const filteredDoctors = doctorsList.filter((doc) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;
    const nameMatch = (doc.name || "").toLowerCase().includes(term);
    const expMatch = (doc.expertise || []).some((e) =>
      e.toLowerCase().includes(term)
    );
    return nameMatch || expMatch;
  });

  return (
    <Box sx={{ bgcolor: DARK_BG, color: "#f1f5f9", minHeight: "80vh", pb: 8 }}>
      <Loading isloading={isLoading} />

      <Box sx={heroBannerSx}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            MEDICAL SPECIALISTS
          </Typography>
          <Typography
            variant="h3"
            component="h1"
            sx={{
              fontWeight: 800,
              color: "#f8fafc",
              mt: 0.5,
              mb: 1.5,
              fontSize: { xs: "2rem", md: "2.75rem" },
            }}
          >
            Find a Doctor & Book Consultation
          </Typography>
          <Typography variant="body1" sx={{ color: "#94a3b8", maxWidth: 620, mb: 3 }}>
            Browse our specialist physicians by name or expertise and schedule
            your hospital or online consultation.
          </Typography>

          <TextField
            placeholder="Search by doctor name or specialty..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            size="small"
            sx={{ ...darkInputSx, width: { xs: "100%", sm: 400 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#64748b" }} />
                </InputAdornment>
              ),
            }}
          />
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 5 }}>
        {!isLoading && filteredDoctors.length === 0 ? (
          <Box sx={{ ...darkCardSx, p: 5, textAlign: "center" }}>
            <Typography variant="h6" sx={{ color: "#f8fafc", mb: 1 }}>
              No doctors listed yet
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
              Doctors added by the hospital administrator will appear here for
              online appointment booking.
            </Typography>
            <Button
              component={Link}
              to="/services"
              variant="contained"
              sx={{ ...primaryGradientBtnSx, px: 3 }}
            >
              Explore Medical Services
            </Button>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredDoctors.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item._id}>
                <DoctorCard item={item} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default Doctor;

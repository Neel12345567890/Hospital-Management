import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Container,
  Grid,
  IconButton,
  InputAdornment,
  Modal,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getservice } from "../slices/getService";
import Loading from "../Loading";
import {
  DARK_BG,
  DARK_CARD_ALT,
  darkCardSx,
  darkInputSx,
  heroBannerSx,
  primaryGradientBtnSx,
} from "../theme/darkClinicalTheme";

const ServiceItem = ({ image, title, description, features = [], price }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Card
        onClick={() => setOpen(true)}
        sx={{
          ...darkCardSx,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          cursor: "pointer",
          overflow: "hidden",
          transition: "transform 0.25s ease, border-color 0.25s ease",
          "&:hover": {
            transform: "translateY(-4px)",
            borderColor: "#2dd4bf",
          },
        }}
      >
        <Box>
          <Box sx={{ position: "relative" }}>
            <CardMedia
              component="img"
              height="190"
              image={image}
              alt={title}
              sx={{ filter: "brightness(0.88)" }}
            />
            {price > 0 && (
              <Chip
                label={`₹${price}`}
                size="small"
                sx={{
                  position: "absolute",
                  top: 12,
                  right: 12,
                  bgcolor: "rgba(5, 13, 22, 0.85)",
                  color: "#2dd4bf",
                  border: "1px solid rgba(45, 212, 191, 0.4)",
                  fontWeight: 700,
                }}
              />
            )}
          </Box>
          <CardContent sx={{ p: 2.75 }}>
            <Typography
              variant="h6"
              sx={{ fontWeight: 700, color: "#f8fafc", mb: 1, fontSize: "1.05rem" }}
            >
              {title}
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", lineHeight: 1.6 }}>
              {description}
            </Typography>
          </CardContent>
        </Box>

        <CardActions sx={{ px: 2.75, pb: 2.25, pt: 0 }}>
          <Button
            size="small"
            endIcon={<ArrowForwardIcon fontSize="small" />}
            sx={{
              color: "#38bdf8",
              textTransform: "none",
              fontWeight: 600,
              px: 0,
              "&:hover": { bgcolor: "transparent", color: "#2dd4bf" },
            }}
          >
            View Details ({features.length} features)
          </Button>
        </CardActions>
      </Card>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: { xs: "92%", sm: 500 },
            maxHeight: "90vh",
            overflowY: "auto",
            bgcolor: DARK_CARD_ALT,
            color: "#f1f5f9",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            borderRadius: "18px",
            boxShadow: "0 24px 64px rgba(0, 0, 0, 0.65)",
            p: 3.5,
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#f8fafc" }}>
              {title}
            </Typography>
            <IconButton
              aria-label="close modal"
              onClick={() => setOpen(false)}
              sx={{ color: "#94a3b8" }}
            >
              <CloseIcon />
            </IconButton>
          </Stack>

          <Box
            component="img"
            src={image}
            alt={title}
            sx={{
              width: "100%",
              height: 210,
              objectFit: "cover",
              borderRadius: "12px",
              mb: 2,
            }}
          />

          <Typography variant="body1" sx={{ color: "#cbd5e1", mb: 2.5, lineHeight: 1.7 }}>
            {description}
          </Typography>

          <Typography
            variant="subtitle2"
            sx={{
              color: "#2dd4bf",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              mb: 1.25,
            }}
          >
            Included Clinical Features
          </Typography>

          <Stack spacing={1} mb={3}>
            {features.map((feature, index) => (
              <Stack direction="row" spacing={1} alignItems="center" key={index}>
                <CheckCircleOutlineIcon sx={{ fontSize: 18, color: "#2dd4bf" }} />
                <Typography variant="body2" sx={{ color: "#e2e8f0" }}>
                  {feature}
                </Typography>
              </Stack>
            ))}
          </Stack>

          <Stack direction="row" spacing={2} justifyContent="space-between" alignItems="center">
            {price > 0 && (
              <Typography variant="h6" sx={{ color: "#38bdf8", fontWeight: 800 }}>
                Starting at ₹{price}
              </Typography>
            )}
            <Button
              component={Link}
              to="/doctor"
              variant="contained"
              sx={{ ...primaryGradientBtnSx, ml: "auto", px: 3 }}
            >
              Book Consultation
            </Button>
          </Stack>
        </Box>
      </Modal>
    </>
  );
};

const OurServicesPage = () => {
  const dispatch = useDispatch();
  const { service, isLoading } = useSelector((state) => state.service);
  const [query, setQuery] = useState("");

  useEffect(() => {
    dispatch(getservice());
  }, [dispatch]);

  const servicesList = service?.user_service || [];
  const filteredServices = servicesList.filter((item) => {
    const label = (item.title || item.name || "").toLowerCase();
    const desc = (item.description || "").toLowerCase();
    const term = query.trim().toLowerCase();
    return !term || label.includes(term) || desc.includes(term);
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
            COMPREHENSIVE CLINICAL OFFERINGS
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
            Medical & Diagnostic Services
          </Typography>
          <Typography variant="body1" sx={{ color: "#94a3b8", maxWidth: 640, mb: 3 }}>
            Explore specialized outpatient, surgical, diagnostic, and emergency
            care services available at Health Haven Hospital.
          </Typography>

          <TextField
            placeholder="Search services (e.g. Cardiology, Emergency, Lab)..."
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
        {filteredServices.length === 0 ? (
          <Box sx={{ ...darkCardSx, p: 5, textAlign: "center" }}>
            <Typography variant="h6" sx={{ color: "#f8fafc", mb: 1 }}>
              No matching services found
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8" }}>
              Try clearing your search filter or contact our desk at +91 7990743263.
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredServices.map((item, index) => (
              <Grid item xs={12} sm={6} md={4} key={item._id || index}>
                <ServiceItem
                  image={item.image}
                  title={item.title || item.name}
                  description={item.description}
                  features={item.features || []}
                  price={item.price}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default OurServicesPage;

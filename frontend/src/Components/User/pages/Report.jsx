import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Box,
  Container,
  Grid,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import {
  DARK_BG,
  darkCardSx,
  heroBannerSx,
} from "../theme/darkClinicalTheme";

const Report = () => {
  const [datas, setDatas] = useState();
  const { id } = useParams();
  const token = localStorage.getItem("jwt");

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5000/patient/single-appointment/${id}`,
          { headers: { authorization: token } }
        );
        setDatas(data?.appointment);
      } catch (error) {
        console.log(error.message);
      }
    };
    fetchReport();
  }, [id, token]);

  return (
    <Box sx={{ bgcolor: DARK_BG, color: "#f1f5f9", minHeight: "80vh", pb: 8 }}>
      <Box sx={heroBannerSx}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            CLINICAL SUMMARY
          </Typography>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5 }}>
            Medical Report
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 5 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={5}>
            <Box sx={{ ...darkCardSx, p: 3.5, height: "100%" }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: "#2dd4bf", mb: 2 }}>
                Patient Details
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Name:</strong> {datas?.user?.username || "—"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Email:</strong> {datas?.user?.email || "—"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Phone:</strong> {datas?.user?.phone || "—"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Location:</strong> {datas?.user?.location || "—"}
              </Typography>
              <Typography variant="body1">
                <strong>Age:</strong> {datas?.user?.age || "—"}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={7}>
            <Box sx={{ ...darkCardSx, p: 3.5, height: "100%" }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: "#38bdf8", mb: 2 }}>
                Diagnosis & Prescription
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Date:</strong>{" "}
                {datas?.date ? new Date(datas.date).toLocaleDateString() : "—"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Condition:</strong> {datas?.disease || "—"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Doctor:</strong> {datas?.doctor?.name || "—"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                <strong>Invoice:</strong> ₹{datas?.doctor?.ammount || "0"}
              </Typography>
              <Typography variant="body1" sx={{ mb: 2 }}>
                <strong>Notes:</strong> {datas?.about || "—"}
              </Typography>

              <Typography variant="subtitle1" sx={{ fontWeight: 700, color: "#2dd4bf", mb: 1 }}>
                Prescribed Medicines
              </Typography>
              <List dense>
                {(datas?.medicine || []).map((med, index) => (
                  <ListItem
                    key={index}
                    sx={{
                      border: "1px solid rgba(56, 189, 248, 0.2)",
                      borderRadius: "8px",
                      mb: 1,
                      bgcolor: DARK_BG,
                    }}
                  >
                    <ListItemText primary={med} />
                  </ListItem>
                ))}
              </List>
              <Typography variant="body2" sx={{ color: "#94a3b8", mt: 1 }}>
                <strong>Payment Status:</strong> {datas?.payment || "pending"}
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Report;

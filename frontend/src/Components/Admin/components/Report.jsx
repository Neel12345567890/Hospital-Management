import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import { adminCardSx, adminInputSx } from "../theme";

function Report() {
  const { id } = useParams();
  const [data, setDatas] = useState();
  const [medicine, setMedicineList] = useState([]);
  const [medicineInput, setMedicineInput] = useState("");
  const [about, setAbout] = useState("");

  useEffect(() => {
    const fetchdata = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/single/${id}`, {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        });
        const appt = response.data.appointment;
        setDatas(appt);
        if (Array.isArray(appt?.medicine)) setMedicineList(appt.medicine);
        if (appt?.about) setAbout(appt.about);
      } catch (error) {
        console.error(error);
      }
    };
    fetchdata();
  }, [id]);

  const handleAddMedicine = () => {
    if (medicineInput.trim() !== "") {
      setMedicineList([...medicine, medicineInput.trim()]);
      setMedicineInput("");
    }
  };

  const handleRemoveMedicine = (idx) => {
    setMedicineList(medicine.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.patch(
        "http://localhost:5000/update-medicine",
        { _id: id, medicine, about },
        {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        }
      );
      if (response.status === 200) {
        toast.success("Report updated successfully");
      } else {
        toast.error("Failed to update report");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update report");
    }
  };

  return (
    <Box sx={{ maxWidth: 680, mx: "auto" }}>
      <Box sx={{ ...adminCardSx, p: { xs: 2.5, sm: 4 } }}>
        <Typography variant="h4" sx={{ color: "#f8fafc", fontWeight: 700, mb: 0.5 }}>
          Medical Report Builder
        </Typography>
        <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
          Update prescribed medicines and diagnostic notes for this appointment.
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Patient"
                value={data?.user?.username || ""}
                disabled
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Doctor"
                value={data?.doctor?.name || ""}
                disabled
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Invoice Amount"
                value={data?.invoice ?? data?.doctor?.ammount ?? ""}
                disabled
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ color: "#cbd5e1", mb: 1 }}>
                Prescribed Medicines
              </Typography>
              <Stack direction="row" spacing={1.5} mb={1.5}>
                <TextField
                  fullWidth
                  size="small"
                  label="Add medicine & dosage"
                  value={medicineInput}
                  onChange={(e) => setMedicineInput(e.target.value)}
                  sx={adminInputSx}
                />
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={handleAddMedicine}
                  sx={{
                    whiteSpace: "nowrap",
                    textTransform: "none",
                    color: "#2dd4bf",
                    borderColor: "rgba(45, 212, 191, 0.4)",
                  }}
                >
                  Add
                </Button>
              </Stack>

              {medicine.length > 0 && (
                <Stack direction="row" flexWrap="wrap" gap={1}>
                  {medicine.map((med, idx) => (
                    <Chip
                      key={`${med}-${idx}`}
                      label={med}
                      onDelete={() => handleRemoveMedicine(idx)}
                      sx={{
                        bgcolor: "rgba(56, 189, 248, 0.12)",
                        color: "#38bdf8",
                        "& .MuiChip-deleteIcon": { color: "#94a3b8" },
                      }}
                    />
                  ))}
                </Stack>
              )}
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Clinical Notes / Disease Summary"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                sx={adminInputSx}
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{
                  px: 4,
                  py: 1.2,
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 600,
                  bgcolor: "#0d9488",
                  color: "#ffffff",
                  "&:hover": { bgcolor: "#0f766e" },
                }}
              >
                Save Report
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Box>
  );
}

export default Report;

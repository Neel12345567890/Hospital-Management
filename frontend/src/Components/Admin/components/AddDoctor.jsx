import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { MultiSelect } from "react-multi-select-component";
import toast from "react-hot-toast";
import { adminCardSx, adminInputSx } from "../theme";
import "./doctor.css";

const TIME_SLOTS = [
  { label: "10:00 AM – 12:00 PM", value: "10AM-12PM" },
  { label: "12:30 PM – 2:30 PM", value: "12.30PM-2.30PM" },
  { label: "3:00 PM – 5:00 PM", value: "3PM-5PM" },
];

const AddDoctorForm = () => {
  const [name, setName] = useState("");
  const [expertise, setExpertise] = useState([""]);
  const [image, setImage] = useState("");
  const [selectdate, setSelectDate] = useState([]);
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [desc, setDesc] = useState("");
  const [ammount, setAmmount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const date = selectdate.map((option) => option.value);

  const handleExpertiseChange = (index, value) => {
    const updated = [...expertise];
    updated[index] = value;
    setExpertise(updated);
  };

  const handleRemoveExpertise = (index) => {
    if (expertise.length > 1) {
      setExpertise(expertise.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const doctorData = {
        name,
        expertise: expertise.filter((item) => item.trim() !== ""),
        image: image || undefined,
        date,
        contact,
        email,
        password,
        desc,
        ammount,
      };
      await axios.post("http://localhost:5000/doctor", doctorData, {
        headers: { authorization: localStorage.getItem("jwt") },
      });
      setName("");
      setExpertise([""]);
      setImage("");
      setSelectDate([]);
      setContact("");
      setEmail("");
      setPassword("");
      setDesc("");
      setAmmount("");
      toast.success("Doctor added successfully");
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to add doctor");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 760, mx: "auto" }}>
      <Box sx={{ ...adminCardSx, p: { xs: 2.5, sm: 4 } }}>
        <Typography variant="h4" sx={{ color: "#f8fafc", fontWeight: 700, mb: 0.5 }}>
          Register Specialist Doctor
        </Typography>
        <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
          Create a doctor account with specialty tags, consultation fee, and OPD schedule.
        </Typography>

        <form onSubmit={handleSubmit}>
          <Grid container spacing={2.5}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                fullWidth
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Contact Number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
                fullWidth
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Account Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                fullWidth
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Consultation Fee (₹)"
                type="number"
                value={ammount}
                onChange={(e) => setAmmount(e.target.value)}
                required
                fullWidth
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Profile Image URL (optional)"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                fullWidth
                sx={adminInputSx}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Clinical Bio / Description"
                multiline
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                required
                fullWidth
                sx={adminInputSx}
              />
            </Grid>

            <Grid item xs={12}>
              <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Typography variant="subtitle2" sx={{ color: "#cbd5e1" }}>
                  Areas of Expertise
                </Typography>
                <Button
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={() => setExpertise([...expertise, ""])}
                  sx={{ textTransform: "none", color: "#2dd4bf" }}
                >
                  Add Specialty
                </Button>
              </Stack>

              <Stack spacing={1.5}>
                {expertise.map((value, index) => (
                  <Stack direction="row" spacing={1} alignItems="center" key={index}>
                    <TextField
                      label={`Specialty ${index + 1}`}
                      value={value}
                      onChange={(e) => handleExpertiseChange(index, e.target.value)}
                      required
                      fullWidth
                      size="small"
                      sx={adminInputSx}
                    />
                    {expertise.length > 1 && (
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveExpertise(index)}
                        sx={{ color: "#94a3b8" }}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>
                    )}
                  </Stack>
                ))}
              </Stack>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle2" sx={{ color: "#cbd5e1", mb: 1 }}>
                Available Consultation Slots
              </Typography>
              <MultiSelect
                options={TIME_SLOTS}
                value={selectdate}
                onChange={setSelectDate}
                labelledBy="Choose Consultation Slots"
                className="select"
              />
            </Grid>

            <Grid item xs={12}>
              <Button
                type="submit"
                variant="contained"
                size="large"
                disabled={submitting}
                sx={{
                  px: 4,
                  py: 1.25,
                  borderRadius: "8px",
                  textTransform: "none",
                  fontWeight: 600,
                  bgcolor: "#0d9488",
                  color: "#ffffff",
                  "&:hover": { bgcolor: "#0f766e" },
                }}
              >
                {submitting ? "Creating Doctor..." : "Save Doctor"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </Box>
  );
};

export default AddDoctorForm;

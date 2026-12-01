import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  FormControlLabel,
  FormLabel,
  Grid,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import toast from "react-hot-toast";
import {
  DARK_BG,
  darkCardSx,
  darkInputSx,
  heroBannerSx,
  primaryGradientBtnSx,
} from "../theme/darkClinicalTheme";

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({});
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userContact, setUserContact] = useState("");
  const [userAddress, setUserAddress] = useState("");
  const [userGender, setUserGender] = useState("");
  const [userAge, setUserAge] = useState("");

  const fetch_user = async () => {
    try {
      const response = await axios.get("http://localhost:5000/userdetails", {
        headers: {
          authorization: localStorage.getItem("jwt"),
        },
      });
      setUser(response?.data?.data || {});
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetch_user();
  }, [isEditing]);

  useEffect(() => {
    setUserName(user?.username || "");
    setUserEmail(user?.email || "");
    setUserContact(user?.phone || "");
    setUserAddress(user?.location || "");
    setUserGender(user?.gender || "");
    setUserAge(user?.age || "");
  }, [user, isEditing]);

  const handleSaveClick = async () => {
    try {
      await axios.put(
        "http://localhost:5000/updatepatient",
        {
          username: userName,
          email: userEmail,
          password: userPassword,
          phone: userContact,
          location: userAddress,
          age: userAge,
          gender: userGender,
        },
        {
          headers: {
            authorization: localStorage.getItem("jwt"),
          },
        }
      );
      setUserPassword("");
      toast.success("Profile Updated Successfully");
      setIsEditing(false);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to update profile");
    }
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    setUserPassword("");
  };

  return (
    <Box sx={{ bgcolor: DARK_BG, color: "#f1f5f9", minHeight: "80vh", pb: 8 }}>
      <Box sx={heroBannerSx}>
        <Container maxWidth="md">
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            ACCOUNT SETTINGS
          </Typography>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5 }}>
            Patient Profile
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: 5 }}>
        <Box sx={{ ...darkCardSx, p: { xs: 3, sm: 4 } }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              {isEditing ? (
                <TextField
                  label="Name"
                  fullWidth
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  sx={darkInputSx}
                />
              ) : (
                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b" }}>Name</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{userName || "—"}</Typography>
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              {isEditing ? (
                <TextField
                  label="Email"
                  fullWidth
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  sx={darkInputSx}
                />
              ) : (
                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b" }}>Email</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{userEmail || "—"}</Typography>
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              {isEditing ? (
                <TextField
                  label="New Password (optional)"
                  fullWidth
                  type="password"
                  value={userPassword}
                  onChange={(e) => setUserPassword(e.target.value)}
                  sx={darkInputSx}
                />
              ) : (
                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b" }}>Password</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>••••••••</Typography>
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              {isEditing ? (
                <TextField
                  label="Contact"
                  fullWidth
                  value={userContact}
                  onChange={(e) => setUserContact(e.target.value)}
                  sx={darkInputSx}
                />
              ) : (
                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b" }}>Contact</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{userContact || "—"}</Typography>
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              {isEditing ? (
                <TextField
                  label="Address"
                  fullWidth
                  value={userAddress}
                  onChange={(e) => setUserAddress(e.target.value)}
                  sx={darkInputSx}
                />
              ) : (
                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b" }}>Address</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{userAddress || "—"}</Typography>
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              {isEditing ? (
                <TextField
                  label="Age"
                  fullWidth
                  value={userAge}
                  onChange={(e) => setUserAge(e.target.value)}
                  sx={darkInputSx}
                />
              ) : (
                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b" }}>Age</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{userAge || "—"}</Typography>
                </Box>
              )}
            </Grid>

            <Grid item xs={12}>
              {isEditing ? (
                <Box>
                  <FormLabel sx={{ color: "#94a3b8" }}>Gender</FormLabel>
                  <RadioGroup
                    row
                    value={userGender}
                    onChange={(e) => setUserGender(e.target.value)}
                  >
                    {["Male", "Female", "Other"].map((g) => (
                      <FormControlLabel
                        key={g}
                        value={g}
                        control={<Radio sx={{ color: "#64748b", "&.Mui-checked": { color: "#2dd4bf" } }} />}
                        label={g}
                      />
                    ))}
                  </RadioGroup>
                </Box>
              ) : (
                <Box>
                  <Typography variant="caption" sx={{ color: "#64748b" }}>Gender</Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{userGender || "—"}</Typography>
                </Box>
              )}
            </Grid>
          </Grid>

          <Stack direction="row" spacing={2} mt={4}>
            {isEditing ? (
              <>
                <Button variant="contained" onClick={handleSaveClick} sx={{ ...primaryGradientBtnSx, px: 3 }}>
                  Save Changes
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleCancelClick}
                  sx={{ borderRadius: "10px", textTransform: "none", color: "#cbd5e1", borderColor: "rgba(148,163,184,0.3)" }}
                >
                  Cancel
                </Button>
              </>
            ) : (
              <Button variant="contained" onClick={() => setIsEditing(true)} sx={{ ...primaryGradientBtnSx, px: 3 }}>
                Edit Profile
              </Button>
            )}
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default UserProfile;

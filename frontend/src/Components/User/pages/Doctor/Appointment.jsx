import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import PaymentIcon from "@mui/icons-material/Payment";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import { getpatient } from "../../slices/patientSlice";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import KhaltiCheckout from "khalti-checkout-web";
import moment from "moment";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  DARK_BG,
  DARK_CARD,
  DARK_CARD_ALT,
  darkCardSx,
  heroBannerSx,
  primaryGradientBtnSx,
} from "../../theme/darkClinicalTheme";

export default function Appointment() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const tokens = localStorage.getItem("jwt");
  const appointment = useSelector((state) => state.patient);

  const [selectedAppt, setSelectedAppt] = useState(null);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    dispatch(getpatient());
  }, [dispatch]);

  const makePayment = async (appointmentId) => {
    setPaying(true);
    try {
      await axios.post(
        "http://localhost:5000/patient/payment",
        { status: "paid", _id: appointmentId },
        { headers: { authorization: tokens } }
      );
      toast.success("Payment successful! Report unlocked.");
      setSelectedAppt(null);
      dispatch(getpatient());
    } catch (error) {
      toast.error(error?.response?.data?.message || "Payment failed");
    } finally {
      setPaying(false);
    }
  };

  const handleKhaltiPayment = () => {
    if (!selectedAppt) return;
    const amount = Number(selectedAppt?.doctor?.ammount) || 500;
    const apptId = selectedAppt._id;

    try {
      const checkout = new KhaltiCheckout({
        publicKey: "test_public_key_2a7f2e2188034b8c8afe09bba670bd67",
        productIdentity: apptId,
        productName: "Health Haven Hospital",
        productUrl: "http://localhost:3000",
        eventHandler: {
          onSuccess() {
            makePayment(apptId);
          },
          onError(error) {
            toast.error(
              error?.detail || "Khalti test widget failed. Use Complete Test Payment instead."
            );
          },
          onClose() {},
        },
        paymentPreference: [
          "KHALTI",
          "EBANKING",
          "MOBILE_BANKING",
          "CONNECT_IPS",
          "SCT",
        ],
      });
      checkout.show({ amount: amount * 100 });
    } catch (err) {
      toast.error("Unable to open Khalti widget. Use Complete Test Payment.");
    }
  };

  const rows = appointment?.list?.user_appointments || [];

  return (
    <Box sx={{ bgcolor: DARK_BG, color: "#f1f5f9", minHeight: "80vh", pb: 8 }}>
      <Box sx={heroBannerSx}>
        <Container maxWidth="lg">
          <Typography
            variant="overline"
            sx={{ color: "#2dd4bf", fontWeight: 700, letterSpacing: "0.1em" }}
          >
            PATIENT DASHBOARD
          </Typography>
          <Typography variant="h3" component="h1" sx={{ fontWeight: 800, color: "#f8fafc", mt: 0.5 }}>
            My Appointments & Invoices
          </Typography>
          <Typography variant="body2" sx={{ color: "#94a3b8", mt: 0.75 }}>
            Pay your consultation invoice to unlock and view your doctor&apos;s report and prescribed medicines.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ mt: 5 }}>
        {rows.length === 0 ? (
          <Box sx={{ ...darkCardSx, p: 5, textAlign: "center" }}>
            <Typography variant="h6" sx={{ color: "#f8fafc", mb: 1 }}>
              No appointments booked yet
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8", mb: 3 }}>
              Select a specialist doctor to schedule your first consultation.
            </Typography>
            <Button component={Link} to="/doctor" variant="contained" sx={{ ...primaryGradientBtnSx, px: 3 }}>
              Browse Doctors
            </Button>
          </Box>
        ) : (
          <TableContainer
            component={Paper}
            sx={{
              bgcolor: DARK_CARD,
              border: "1px solid rgba(56, 189, 248, 0.18)",
              borderRadius: "16px",
              overflowX: "auto",
            }}
          >
            <Table sx={{ minWidth: 680 }} aria-label="appointments table">
              <TableHead sx={{ bgcolor: DARK_CARD_ALT }}>
                <TableRow>
                  {["Doctor", "Condition", "Date", "Fee", "Payment", "Report"].map((h) => (
                    <TableCell
                      key={h}
                      sx={{
                        color: "#2dd4bf",
                        fontWeight: 700,
                        borderBottom: "1px solid rgba(56, 189, 248, 0.16)",
                      }}
                    >
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((item) => {
                  const hasReportData =
                    (Array.isArray(item?.medicine) && item.medicine.length > 0) ||
                    Boolean(item?.about);

                  return (
                    <TableRow
                      key={item._id}
                      sx={{
                        "& td": {
                          color: "#e2e8f0",
                          borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
                        },
                      }}
                    >
                      <TableCell sx={{ fontWeight: 600 }}>{item?.doctor?.name}</TableCell>
                      <TableCell>{item?.disease}</TableCell>
                      <TableCell>
                        {moment.utc(item?.date).format("MM/DD/YYYY")}
                      </TableCell>
                      <TableCell>₹{item?.doctor?.ammount ?? 0}</TableCell>
                      <TableCell>
                        {item?.payment !== "paid" ? (
                          <Button
                            size="small"
                            variant="contained"
                            startIcon={<PaymentIcon fontSize="small" />}
                            onClick={() => setSelectedAppt(item)}
                            sx={{ ...primaryGradientBtnSx, px: 2 }}
                          >
                            Pay Now
                          </Button>
                        ) : (
                          <Chip
                            label="Paid"
                            size="small"
                            sx={{
                              bgcolor: "rgba(45, 212, 191, 0.16)",
                              color: "#2dd4bf",
                              fontWeight: 700,
                            }}
                          />
                        )}
                      </TableCell>
                      <TableCell>
                        {item?.payment === "paid" ? (
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DescriptionOutlinedIcon fontSize="small" />}
                            onClick={() => navigate(`/report/${item._id}`)}
                            sx={{
                              borderRadius: "8px",
                              textTransform: "none",
                              fontWeight: 600,
                              color: "#38bdf8",
                              borderColor: "rgba(56, 189, 248, 0.4)",
                            }}
                          >
                            View Report
                          </Button>
                        ) : (
                          <Typography
                            variant="caption"
                            sx={{ color: hasReportData ? "#fbbf24" : "#64748b" }}
                          >
                            {hasReportData
                              ? "Report ready — pay to unlock"
                              : "Pending payment"}
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>

      {/* Test / Khalti Payment Modal */}
      <Dialog
        open={Boolean(selectedAppt)}
        onClose={() => !paying && setSelectedAppt(null)}
        PaperProps={{
          sx: {
            bgcolor: DARK_CARD_ALT,
            color: "#f1f5f9",
            border: "1px solid rgba(56, 189, 248, 0.25)",
            borderRadius: "16px",
            minWidth: { xs: "90%", sm: 420 },
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, color: "#f8fafc" }}>
          Consultation Payment (Test Mode)
        </DialogTitle>
        <DialogContent>
          <Stack spacing={1.25} sx={{ mt: 0.5 }}>
            <Typography variant="body2" sx={{ color: "#94a3b8" }}>
              Doctor:{" "}
              <Box component="span" sx={{ color: "#f8fafc", fontWeight: 600 }}>
                {selectedAppt?.doctor?.name}
              </Box>
            </Typography>
            <Typography variant="body2" sx={{ color: "#94a3b8" }}>
              Condition:{" "}
              <Box component="span" sx={{ color: "#f8fafc", fontWeight: 600 }}>
                {selectedAppt?.disease}
              </Box>
            </Typography>
            <Divider sx={{ my: 1, borderColor: "rgba(148, 163, 184, 0.16)" }} />
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="subtitle1" sx={{ color: "#cbd5e1", fontWeight: 600 }}>
                Consultation Fee
              </Typography>
              <Typography variant="h5" sx={{ color: "#2dd4bf", fontWeight: 800 }}>
                ₹{selectedAppt?.doctor?.ammount ?? 0}
              </Typography>
            </Stack>
            <Typography variant="caption" sx={{ color: "#64748b" }}>
              Use instant test payment to unlock the medical report locally, or
              open the Khalti test checkout widget.
            </Typography>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, flexDirection: "column", gap: 1.25 }}>
          <Button
            fullWidth
            variant="contained"
            disabled={paying}
            startIcon={<CheckCircleOutlineIcon />}
            onClick={() => makePayment(selectedAppt._id)}
            sx={{ ...primaryGradientBtnSx, py: 1.2 }}
          >
            {paying
              ? "Processing..."
              : `Complete Test Payment (₹${selectedAppt?.doctor?.ammount ?? 0})`}
          </Button>
          <Button
            fullWidth
            variant="outlined"
            disabled={paying}
            onClick={handleKhaltiPayment}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "10px",
              color: "#cbd5e1",
              borderColor: "rgba(148, 163, 184, 0.3)",
              ml: "0 !important",
            }}
          >
            Pay via Khalti Test Widget
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

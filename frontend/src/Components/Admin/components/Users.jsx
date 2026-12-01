import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import axios from "axios";
import moment from "moment";
import { Link } from "react-router-dom";
import { adminCardSx, adminDataGridSx, adminInputSx } from "../theme";

export default function Users() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/appointments", {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        });
        setAppointments(response.data.all_appointments || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filtered = appointments.filter((row) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const patient = (row.user?.username || "").toLowerCase();
    const doctor = (row.doctor?.name || "").toLowerCase();
    const disease = (row.disease || "").toLowerCase();
    return patient.includes(q) || doctor.includes(q) || disease.includes(q);
  });

  const paidCount = appointments.filter((a) => a.payment === "paid").length;

  const columns = [
    {
      field: "user",
      headerName: "Patient",
      flex: 1,
      minWidth: 160,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontWeight: 600, color: "#f8fafc" }}>
          {params.row.user?.username || "Unknown"}
        </Typography>
      ),
    },
    {
      field: "doctor",
      headerName: "Doctor",
      flex: 1,
      minWidth: 170,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ color: "#cbd5e1" }}>
          {params.row?.doctor?.name || "—"}
        </Typography>
      ),
    },
    {
      field: "disease",
      headerName: "Condition",
      flex: 1.2,
      minWidth: 180,
    },
    {
      field: "date",
      headerName: "Date",
      width: 130,
      renderCell: (params) =>
        params.row.date ? moment(params.row.date).format("YYYY-MM-DD") : "—",
    },
    {
      field: "payment",
      headerName: "Payment",
      width: 120,
      renderCell: (params) => {
        const isPaid = params.value === "paid";
        return (
          <Chip
            label={isPaid ? "Paid" : "Pending"}
            size="small"
            sx={{
              height: 24,
              fontWeight: 600,
              fontSize: "0.75rem",
              bgcolor: isPaid ? "rgba(45, 212, 191, 0.14)" : "rgba(251, 191, 36, 0.14)",
              color: isPaid ? "#2dd4bf" : "#fbbf24",
            }}
          />
        );
      },
    },
    {
      field: "report",
      headerName: "Report",
      width: 140,
      sortable: false,
      renderCell: (params) => (
        <Button
          component={Link}
          to={`/report/${params.row._id}`}
          size="small"
          variant="outlined"
          startIcon={<DescriptionOutlinedIcon fontSize="small" />}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "7px",
            color: "#38bdf8",
            borderColor: "rgba(56, 189, 248, 0.35)",
            "&:hover": {
              borderColor: "#38bdf8",
              bgcolor: "rgba(56, 189, 248, 0.1)",
            },
          }}
        >
          Report
        </Button>
      ),
    },
  ];

  return (
    <Box>
      <Box
        sx={{
          ...adminCardSx,
          p: 2.5,
          mb: 2.5,
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ color: "#f8fafc", fontWeight: 700 }}>
            Appointments ({appointments.length})
          </Typography>
          <Typography variant="body2" sx={{ color: "#94a3b8" }}>
            {paidCount} paid • {appointments.length - paidCount} pending payment
          </Typography>
        </Box>

        <TextField
          size="small"
          placeholder="Search patient, doctor, or condition..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ ...adminInputSx, minWidth: { sm: 280 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#64748b", fontSize: 18 }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      <Box sx={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={filtered}
          columns={columns}
          getRowId={(row) => row._id}
          loading={loading}
          rowHeight={60}
          initialState={{
            pagination: { paginationModel: { pageSize: 8 } },
          }}
          pageSizeOptions={[8, 20, 50]}
          disableRowSelectionOnClick
          sx={adminDataGridSx}
        />
      </Box>
    </Box>
  );
}

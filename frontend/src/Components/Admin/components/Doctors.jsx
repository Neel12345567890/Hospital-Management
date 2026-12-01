import React, { useEffect, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { adminCardSx, adminDataGridSx, adminInputSx } from "../theme";

export default function Doctors() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:5000/public/doctor", {
        headers: {
          "Content-Type": "application/json",
          authorization: localStorage.getItem("jwt"),
        },
      });
      setData(response.data.doctors || []);
    } catch (error) {
      toast.error("Unable to load doctors");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (doctorId, doctorName) => {
    const token = localStorage.getItem("jwt");
    try {
      await axios.delete(`http://localhost:5000/doctor/${doctorId}`, {
        headers: {
          "Content-Type": "application/json",
          authorization: token,
        },
      });
      setData((prev) => prev.filter((d) => d._id !== doctorId));
      toast.success(`Removed ${doctorName}`);
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to delete doctor");
    }
  };

  const filtered = data.filter((doc) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    const nameHit = (doc.name || "").toLowerCase().includes(q);
    const expHit = (doc.expertise || []).some((e) => e.toLowerCase().includes(q));
    return nameHit || expHit;
  });

  const columns = [
    {
      field: "name",
      headerName: "Doctor",
      flex: 1.4,
      minWidth: 220,
      renderCell: (params) => (
        <Stack direction="row" spacing={1.5} alignItems="center">
          <Avatar
            src={params.row.image}
            alt={params.row.name}
            sx={{ width: 34, height: 34, bgcolor: "#0d9488", fontSize: "0.85rem" }}
          >
            {(params.row.name || "D").charAt(0)}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontWeight: 600, color: "#f8fafc" }} noWrap>
              {params.row.name}
            </Typography>
            <Typography variant="caption" sx={{ color: "#64748b", display: "block" }} noWrap>
              {params.row.email}
            </Typography>
          </Box>
        </Stack>
      ),
    },
    {
      field: "expertise",
      headerName: "Specialty",
      flex: 1.3,
      minWidth: 200,
      renderCell: (params) => (
        <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
          {(params.value || []).map((item) => (
            <Chip
              key={item}
              label={item}
              size="small"
              sx={{
                height: 24,
                bgcolor: "rgba(56, 189, 248, 0.1)",
                color: "#38bdf8",
                border: "1px solid rgba(56, 189, 248, 0.24)",
                fontSize: "0.75rem",
              }}
            />
          ))}
        </Stack>
      ),
    },
    {
      field: "ammount",
      headerName: "Fee",
      width: 110,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ color: "#2dd4bf", fontWeight: 600 }}>
          ₹{params.value ?? 0}
        </Typography>
      ),
    },
    {
      field: "date",
      headerName: "Available Slots",
      flex: 1,
      minWidth: 170,
      renderCell: (params) => {
        const slots = params.value || [];
        return (
          <Typography variant="body2" sx={{ color: slots.length ? "#cbd5e1" : "#64748b" }}>
            {slots.length ? slots.join(", ") : "Not scheduled"}
          </Typography>
        );
      },
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Button
          size="small"
          variant="outlined"
          startIcon={<DeleteOutlineIcon fontSize="small" />}
          onClick={() => handleDelete(params.row._id, params.row.name)}
          sx={{
            textTransform: "none",
            fontWeight: 600,
            borderRadius: "7px",
            color: "#fda4af",
            borderColor: "rgba(244, 63, 94, 0.35)",
            "&:hover": {
              borderColor: "#fb7185",
              bgcolor: "rgba(244, 63, 94, 0.12)",
            },
          }}
        >
          Delete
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
            Medical Staff ({data.length})
          </Typography>
          <Typography variant="body2" sx={{ color: "#94a3b8" }}>
            Manage active hospital specialists and consultation availability.
          </Typography>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <TextField
            size="small"
            placeholder="Search doctors..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ ...adminInputSx, minWidth: { sm: 240 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#64748b", fontSize: 18 }} />
                </InputAdornment>
              ),
            }}
          />
          <Button
            component={Link}
            to="/AddDoctor"
            variant="contained"
            startIcon={<PersonAddAlt1Icon />}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: "8px",
              bgcolor: "#0d9488",
              color: "#ffffff",
              "&:hover": { bgcolor: "#0f766e" },
            }}
          >
            Add Doctor
          </Button>
        </Stack>
      </Box>

      <Box sx={{ width: "100%", height: 500 }}>
        <DataGrid
          rows={filtered}
          columns={columns}
          getRowId={(row) => row._id}
          loading={loading}
          rowHeight={64}
          initialState={{
            pagination: { paginationModel: { pageSize: 8 } },
          }}
          pageSizeOptions={[5, 8, 20]}
          disableRowSelectionOnClick
          sx={adminDataGridSx}
        />
      </Box>
    </Box>
  );
}

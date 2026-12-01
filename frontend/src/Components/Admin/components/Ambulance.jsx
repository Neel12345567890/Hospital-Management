import React, { useEffect, useState } from "react";
import { Box, Chip, InputAdornment, TextField, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import { adminCardSx, adminDataGridSx, adminInputSx } from "../theme";

export default function Ambulance() {
  const [datas, setDatas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchRequests = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/ambulance", {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        });
        setDatas(response.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const filtered = datas.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.name || "").toLowerCase().includes(q) ||
      (item.city || "").toLowerCase().includes(q) ||
      (item.emergencyType || "").toLowerCase().includes(q)
    );
  });

  const columns = [
    { field: "name", headerName: "Caller", flex: 0.9, minWidth: 150 },
    { field: "phoneNumber", headerName: "Phone", flex: 0.8, minWidth: 130 },
    { field: "address", headerName: "Pickup Address", flex: 1.2, minWidth: 180 },
    { field: "city", headerName: "City", flex: 0.7, minWidth: 110 },
    { field: "state", headerName: "State", flex: 0.7, minWidth: 110 },
    { field: "zip", headerName: "ZIP", width: 100 },
    {
      field: "emergencyType",
      headerName: "Emergency Type",
      flex: 0.9,
      minWidth: 160,
      renderCell: (params) => (
        <Chip
          label={params.value || "Urgent"}
          size="small"
          sx={{
            height: 24,
            fontWeight: 600,
            fontSize: "0.75rem",
            bgcolor: "rgba(244, 63, 94, 0.14)",
            color: "#fda4af",
          }}
        />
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
            Ambulance Dispatch Log ({datas.length})
          </Typography>
          <Typography variant="body2" sx={{ color: "#94a3b8" }}>
            Incoming emergency transport requests from patients.
          </Typography>
        </Box>

        <TextField
          size="small"
          placeholder="Search caller, city, or type..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ ...adminInputSx, minWidth: { sm: 260 } }}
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
          loading={loading}
          getRowId={(row) => row._id}
          initialState={{
            pagination: { paginationModel: { pageSize: 10 } },
          }}
          pageSizeOptions={[10, 25, 50]}
          disableRowSelectionOnClick
          sx={adminDataGridSx}
        />
      </Box>
    </Box>
  );
}

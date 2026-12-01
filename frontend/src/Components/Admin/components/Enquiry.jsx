import React, { useEffect, useState } from "react";
import { Box, InputAdornment, TextField, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import { adminCardSx, adminDataGridSx, adminInputSx } from "../theme";

export default function Enquiry() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchEnquiries = async () => {
      setLoading(true);
      try {
        const response = await axios.get("http://localhost:5000/userquery", {
          headers: {
            "Content-Type": "application/json",
            authorization: localStorage.getItem("jwt"),
          },
        });
        setEnquiries(response.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEnquiries();
  }, []);

  const filtered = enquiries.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      (item.name || "").toLowerCase().includes(q) ||
      (item.email || "").toLowerCase().includes(q) ||
      (item.message || "").toLowerCase().includes(q)
    );
  });

  const columns = [
    { field: "name", headerName: "Name", flex: 0.9, minWidth: 160 },
    { field: "email", headerName: "Email", flex: 1.1, minWidth: 200 },
    { field: "contact", headerName: "Contact", flex: 0.8, minWidth: 140 },
    { field: "message", headerName: "Message", flex: 1.8, minWidth: 280 },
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
            Patient Enquiries ({enquiries.length})
          </Typography>
          <Typography variant="body2" sx={{ color: "#94a3b8" }}>
            Messages submitted through the hospital contact form.
          </Typography>
        </Box>

        <TextField
          size="small"
          placeholder="Search enquiries..."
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

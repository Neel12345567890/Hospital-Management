import React from "react";
import { Box, Grid, Typography } from "@mui/material";

const GALLERY_ITEMS = [
  {
    img: "https://cdn.pixabay.com/photo/2013/02/09/04/19/surgery-79584_640.jpg",
    title: "Modular Operation Theater",
  },
  {
    img: "https://cdn.pixabay.com/photo/2016/11/08/05/29/operation-1807543_640.jpg",
    title: "Critical Care & Surgery",
  },
  {
    img: "https://cdn.pixabay.com/photo/2017/10/04/09/56/laboratory-2815641_640.jpg",
    title: "Automated Diagnostic Lab",
  },
  {
    img: "https://cdn.pixabay.com/photo/2017/07/23/10/44/dentist-2530990_640.jpg",
    title: "Dental & Oral Care Suite",
  },
  {
    img: "https://cdn.pixabay.com/photo/2020/04/19/20/10/test-tube-5065426_640.jpg",
    title: "Pathology & Biochemistry",
  },
  {
    img: "https://cdn.pixabay.com/photo/2018/08/02/07/50/medical-procedures-3579029_640.jpg",
    title: "Outpatient Clinical Care",
  },
];

export default function Gallery() {
  return (
    <Grid container spacing={2.5}>
      {GALLERY_ITEMS.map((item) => (
        <Grid item xs={12} sm={6} md={4} key={item.title}>
          <Box
            sx={{
              position: "relative",
              borderRadius: "14px",
              overflow: "hidden",
              border: "1px solid rgba(56, 189, 248, 0.16)",
              bgcolor: "#0c1b2a",
              height: 230,
              "&:hover img": {
                transform: "scale(1.06)",
              },
            }}
          >
            <Box
              component="img"
              src={item.img}
              alt={item.title}
              loading="lazy"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                transition: "transform 0.35s ease",
                filter: "brightness(0.84)",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(6,16,24,0) 45%, rgba(6,16,24,0.88) 100%)",
                display: "flex",
                alignItems: "flex-end",
                p: 2,
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{ color: "#f8fafc", fontWeight: 600 }}
              >
                {item.title}
              </Typography>
            </Box>
          </Box>
        </Grid>
      ))}
    </Grid>
  );
}

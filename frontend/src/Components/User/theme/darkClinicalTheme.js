export const DARK_BG = "#061018";
export const DARK_CARD = "#0b1825";
export const DARK_CARD_ALT = "#0c1b2a";

export const heroBannerSx = {
  background:
    "linear-gradient(135deg, #050d16 0%, #0a1929 55%, #0e2638 100%)",
  borderBottom: "1px solid rgba(56, 189, 248, 0.14)",
  py: { xs: 5, md: 6.5 },
};

export const darkCardSx = {
  boxSizing: "border-box",
  borderRadius: "16px",
  bgcolor: DARK_CARD,
  border: "1px solid rgba(56, 189, 248, 0.18)",
  color: "#f1f5f9",
};

export const darkInputSx = {
  "& .MuiOutlinedInput-root": {
    color: "#f8fafc",
    bgcolor: DARK_BG,
    borderRadius: "10px",
    "& fieldset": {
      borderColor: "rgba(148, 163, 184, 0.25)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(56, 189, 248, 0.55)",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#2dd4bf",
    },
  },
  "& .MuiInputLabel-root": {
    color: "#94a3b8",
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#2dd4bf",
  },
  "& .MuiSelect-icon": {
    color: "#94a3b8",
  },
};

export const primaryGradientBtnSx = {
  borderRadius: "10px",
  fontWeight: 700,
  textTransform: "none",
  background: "linear-gradient(90deg, #0d9488 0%, #0284c7 100%)",
  boxShadow: "0 10px 25px rgba(13, 148, 136, 0.3)",
  "&:hover": {
    background: "linear-gradient(90deg, #14b8a6 0%, #0ea5e9 100%)",
  },
};

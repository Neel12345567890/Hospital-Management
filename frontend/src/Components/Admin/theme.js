import { createContext, useMemo, useState } from "react";
import { createTheme } from "@mui/material/styles";

export const tokens = (mode) => ({
  ...(mode === "dark"
    ? {
        grey: {
          100: "#f1f5f9",
          200: "#cbd5e1",
          300: "#94a3b8",
          400: "#64748b",
          500: "#475569",
          600: "#334155",
          700: "#1e293b",
          800: "#0f172a",
          900: "#061018",
        },
        primary: {
          100: "#f1f5f9",
          200: "#cbd5e1",
          300: "#94a3b8",
          400: "#0b1825",
          500: "#061018",
          600: "#050d16",
          700: "#040b12",
          800: "#03080e",
          900: "#020509",
        },
        greenAccent: {
          100: "#ccfbf1",
          200: "#99f6e4",
          300: "#5eead4",
          400: "#2dd4bf",
          500: "#14b8a6",
          600: "#0d9488",
          700: "#0f766e",
          800: "#115e59",
          900: "#134e4a",
        },
        redAccent: {
          100: "#ffe4e6",
          200: "#fecdd3",
          300: "#fda4af",
          400: "#fb7185",
          500: "#f43f5e",
          600: "#e11d48",
          700: "#be123c",
          800: "#9f1239",
          900: "#881337",
        },
        blueAccent: {
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
        },
      }
    : {
        grey: {
          100: "#0f172a",
          200: "#1e293b",
          300: "#334155",
          400: "#475569",
          500: "#64748b",
          600: "#94a3b8",
          700: "#cbd5e1",
          800: "#e2e8f0",
          900: "#f8fafc",
        },
        primary: {
          100: "#0f172a",
          200: "#1e293b",
          300: "#334155",
          400: "#ffffff",
          500: "#f8fafc",
          600: "#f1f5f9",
          700: "#e2e8f0",
          800: "#cbd5e1",
          900: "#94a3b8",
        },
        greenAccent: {
          100: "#134e4a",
          200: "#115e59",
          300: "#0f766e",
          400: "#0d9488",
          500: "#14b8a6",
          600: "#2dd4bf",
          700: "#5eead4",
          800: "#99f6e4",
          900: "#ccfbf1",
        },
        redAccent: {
          100: "#881337",
          200: "#9f1239",
          300: "#be123c",
          400: "#e11d48",
          500: "#f43f5e",
          600: "#fb7185",
          700: "#fda4af",
          800: "#fecdd3",
          900: "#ffe4e6",
        },
        blueAccent: {
          100: "#0c4a6e",
          200: "#075985",
          300: "#0369a1",
          400: "#0284c7",
          500: "#0ea5e9",
          600: "#38bdf8",
          700: "#7dd3fc",
          800: "#bae6fd",
          900: "#e0f2fe",
        },
      }),
});

export const adminCardSx = {
  bgcolor: "#0b1825",
  border: "1px solid rgba(148, 163, 184, 0.16)",
  borderRadius: "12px",
};

export const adminDataGridSx = {
  border: "1px solid rgba(148, 163, 184, 0.16)",
  borderRadius: "12px",
  bgcolor: "#0b1825",
  color: "#e2e8f0",
  fontSize: "0.875rem",
  "& .MuiDataGrid-columnHeaders": {
    bgcolor: "#0c1b2a",
    color: "#94a3b8",
    fontWeight: 700,
    fontSize: "0.78rem",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    borderBottom: "1px solid rgba(148, 163, 184, 0.16)",
  },
  "& .MuiDataGrid-cell": {
    borderBottom: "1px solid rgba(148, 163, 184, 0.1)",
    py: 1,
  },
  "& .MuiDataGrid-row:hover": {
    bgcolor: "rgba(56, 189, 248, 0.05)",
  },
  "& .MuiDataGrid-footerContainer": {
    bgcolor: "#0c1b2a",
    borderTop: "1px solid rgba(148, 163, 184, 0.16)",
    color: "#94a3b8",
  },
  "& .MuiTablePagination-root, & .MuiIconButton-root": {
    color: "#94a3b8",
  },
  "& .MuiDataGrid-virtualScroller": {
    minHeight: 260,
  },
};

export const adminInputSx = {
  "& .MuiOutlinedInput-root": {
    color: "#f8fafc",
    bgcolor: "#061018",
    borderRadius: "8px",
    "& fieldset": {
      borderColor: "rgba(148, 163, 184, 0.24)",
    },
    "&:hover fieldset": {
      borderColor: "rgba(56, 189, 248, 0.5)",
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
};

export const ThemeContext = (mode) => {
  const colors = tokens(mode);
  return {
    palette: {
      mode,
      ...(mode === "dark"
        ? {
            primary: { main: "#0d9488" },
            secondary: { main: "#0284c7" },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#061018",
              paper: "#0b1825",
            },
            text: {
              primary: "#f1f5f9",
              secondary: "#94a3b8",
            },
          }
        : {
            primary: { main: "#0d9488" },
            secondary: { main: "#0284c7" },
            neutral: {
              dark: colors.grey[700],
              main: colors.grey[500],
              light: colors.grey[100],
            },
            background: {
              default: "#f8fafc",
              paper: "#ffffff",
            },
          }),
    },
    typography: {
      fontFamily: ["Inter", "Segoe UI", "Roboto", "sans-serif"].join(","),
      fontSize: 13,
      h1: { fontSize: 32, fontWeight: 700 },
      h2: { fontSize: 26, fontWeight: 700 },
      h3: { fontSize: 22, fontWeight: 700 },
      h4: { fontSize: 18, fontWeight: 700 },
      h5: { fontSize: 15, fontWeight: 600 },
      h6: { fontSize: 13, fontWeight: 600 },
    },
  };
};

export const ColorModeContext = createContext({
  toggleColorMode: () => {},
});

export const useMode = () => {
  const [mode, setMode] = useState("dark");

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () =>
        setMode((prev) => (prev === "light" ? "dark" : "light")),
    }),
    []
  );

  const theme = useMemo(() => createTheme(ThemeContext(mode)), [mode]);
  return [theme, colorMode];
};

import { createTheme } from "@mui/material/styles";

const prismaTheme = createTheme({
  palette: {
    mode: "light",
    primary: {
      50: "#eff6ff",
      100: "#dbeafe",
      200: "#bfdbfe",
      light: "#3b82f6",
      main: "#2563eb",
      dark: "#1d4ed8",
      contrastText: "#ffffff",
    },
    success: {
      50: "#f0fdf4",
      100: "#dcfce7",
      200: "#bbf7d0",
      light: "#22c55e",
      main: "#16a34a",
      dark: "#15803d",
      contrastText: "#ffffff",
    },
    warning: {
      50: "#fffbeb",
      100: "#fef3c7",
      200: "#fde68a",
      light: "#f59e0b",
      main: "#d97706",
      dark: "#b45309",
      contrastText: "#ffffff",
    },
    error: {
      50: "#fef2f2",
      100: "#fee2e2",
      200: "#fecaca",
      light: "#ef4444",
      main: "#dc2626",
      dark: "#b91c1c",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f8fafc", // fundo da página levemente contrastante
      paper: "#ffffff", // cards, drawers, tabelas e diálogos
    },
    divider: "#e2e8f0",
    text: {
      primary: "#0f172a", // Slate 900 — leitura nítida
      secondary: "#475569", // Slate 600 — contraste AA garantido (era #6b7280)
      disabled: "#94a3b8",
    },
    action: {
      hover: "#f1f5f9",
      selected: "#eff6ff",
    },
    grey: {
      50: "#f8fafc",
      100: "#f1f5f9",
      200: "#e2e8f0",
      300: "#cbd5e1",
      400: "#94a3b8",
      500: "#64748b",
      600: "#475569",
      700: "#334155",
      800: "#1e293b",
      900: "#0f172a",
    },
    gradient: {
      prism: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
      prismHover: "linear-gradient(135deg, #1d4ed8 0%, #1e40af 100%)",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: {
      fontWeight: 700,
      fontSize: "2.25rem",
      lineHeight: 1.3,
      letterSpacing: "-0.02em",
    },
    h2: {
      fontWeight: 700,
      fontSize: "1.875rem",
      lineHeight: 1.35,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: 1.4,
      letterSpacing: "-0.01em",
    },
    h4: { fontWeight: 600, fontSize: "1.25rem", lineHeight: 1.4 },
    h5: { fontWeight: 600, fontSize: "1.125rem", lineHeight: 1.4 },
    h6: { fontWeight: 600, fontSize: "1rem", lineHeight: 1.4 },
    subtitle1: { fontSize: "0.95rem", fontWeight: 600, lineHeight: 1.45 },
    subtitle2: { fontSize: "0.875rem", fontWeight: 600, lineHeight: 1.45 },
    body1: { fontSize: "0.9375rem", lineHeight: 1.5 },
    body2: { fontSize: "0.875rem", lineHeight: 1.5 },
    caption: { fontSize: "0.75rem", lineHeight: 1.4 },
    button: {
      textTransform: "none",
      fontWeight: 500,
      fontSize: "0.875rem",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#f8fafc",
          color: "#0f172a",
        },
      },
    },
    MuiPaper: {
      defaultProps: {
        elevation: 0,
      },
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: "none",
          fontWeight: 500,
          boxShadow: "none",
          "&:hover": {
            boxShadow: "none",
          },
        },
        containedPrimary: {
          backgroundColor: "#2563eb",
          "&:hover": {
            backgroundColor: "#1d4ed8",
          },
        },
        outlined: {
          borderColor: "#cbd5e1",
          color: "#334155",
          "&:hover": {
            backgroundColor: "#f8fafc",
            borderColor: "#94a3b8",
          },
        },
        outlinedPrimary: {
          borderColor: "#bfdbfe",
          color: "#2563eb",
          "&:hover": {
            backgroundColor: "#eff6ff",
            borderColor: "#3b82f6",
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 8,
            fontSize: "0.875rem",
            "& fieldset": {
              borderColor: "#cbd5e1",
            },
            "&:hover fieldset": {
              borderColor: "#94a3b8",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#2563eb",
              borderWidth: 1.5,
            },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontSize: "0.875rem",
          "& fieldset": {
            borderColor: "#cbd5e1",
          },
          "&:hover fieldset": {
            borderColor: "#94a3b8",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#2563eb",
            borderWidth: 1.5,
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
          borderRadius: 6,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: "#475569",
          "&:hover": {
            backgroundColor: "#f1f5f9",
            color: "#0f172a",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: "#e2e8f0",
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: "#e2e8f0",
        },
      },
    },
  },
});

export default prismaTheme;

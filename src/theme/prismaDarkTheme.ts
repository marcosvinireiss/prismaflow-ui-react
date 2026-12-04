import { createTheme } from "@mui/material/styles";

const prismaDarkTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      50: "rgba(96, 165, 250, 0.14)",
      100: "rgba(96, 165, 250, 0.22)",
      200: "rgba(96, 165, 250, 0.35)",
      light: "#93c5fd",
      main: "#60a5fa", // Blue 400: contraste alto para textos, links e ícones sobre fundo escuro
      dark: "#2563eb",
      contrastText: "#ffffff",
    },
    success: {
      50: "rgba(74, 222, 128, 0.14)",
      100: "rgba(74, 222, 128, 0.22)",
      200: "rgba(74, 222, 128, 0.35)",
      light: "#86efac",
      main: "#4ade80",
      dark: "#16a34a",
      contrastText: "#052e16",
    },
    warning: {
      50: "rgba(251, 191, 36, 0.14)",
      100: "rgba(251, 191, 36, 0.22)",
      200: "rgba(251, 191, 36, 0.35)",
      light: "#fde68a",
      main: "#fbbf24",
      dark: "#d97706",
      contrastText: "#451a03",
    },
    error: {
      50: "rgba(248, 113, 113, 0.14)",
      100: "rgba(248, 113, 113, 0.22)",
      200: "rgba(248, 113, 113, 0.35)",
      light: "#fca5a5",
      main: "#f87171",
      dark: "#dc2626",
      contrastText: "#ffffff",
    },
    background: {
      default: "#0f172a", // Slate 900
      paper: "#1e293b",   // Slate 800
    },
    divider: "#334155",
    text: {
      primary: "#f8fafc",   // Slate 50 — branco nítido
      secondary: "#cbd5e1", // Slate 300 — contraste bem mais legível para labels e metadados
      disabled: "#64748b",
    },
    action: {
      hover: "rgba(255, 255, 255, 0.06)",
      selected: "rgba(96, 165, 250, 0.16)",
    },
    grey: {
      50: "#0f172a",
      100: "#1e293b",
      200: "#334155",
      300: "#475569",
      400: "#64748b",
      500: "#94a3b8",
      600: "#cbd5e1",
      700: "#e2e8f0",
      800: "#f1f5f9",
      900: "#f8fafc",
    },
    gradient: {
      prism: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
      prismHover: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    h1: { fontWeight: 700, fontSize: "2.25rem", lineHeight: 1.3, letterSpacing: "-0.02em" },
    h2: { fontWeight: 700, fontSize: "1.875rem", lineHeight: 1.35, letterSpacing: "-0.015em" },
    h3: { fontWeight: 600, fontSize: "1.5rem", lineHeight: 1.4, letterSpacing: "-0.01em" },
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
          backgroundColor: "#0f172a",
          color: "#f8fafc",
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
          backgroundColor: "#2563eb", // mantém o azul vibrante da marca nos botões sólidos
          color: "#ffffff",
          "&:hover": {
            backgroundColor: "#3b82f6",
          },
        },
        outlined: {
          borderColor: "#475569",
          color: "#f1f5f9",
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            borderColor: "#64748b",
          },
        },
        outlinedPrimary: {
          borderColor: "rgba(96, 165, 250, 0.5)",
          color: "#60a5fa",
          "&:hover": {
            backgroundColor: "rgba(96, 165, 250, 0.14)",
            borderColor: "#93c5fd",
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
              borderColor: "#334155",
            },
            "&:hover fieldset": {
              borderColor: "#475569",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#60a5fa",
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
            borderColor: "#334155",
          },
          "&:hover fieldset": {
            borderColor: "#475569",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#60a5fa",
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
          color: "#cbd5e1",
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            color: "#f8fafc",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderColor: "#334155",
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: "#334155",
        },
      },
    },
  },
});

export default prismaDarkTheme;
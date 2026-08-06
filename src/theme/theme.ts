"use client";

import { alpha, createTheme } from "@mui/material/styles";

const primary = "#12106B";

const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: primary,
      light: "#4246D6",
      dark: "#090748",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#F59E0B",
    },
    success: {
      main: "#16865B",
      light: "#E6F6EF",
    },
    warning: {
      main: "#A86608",
      light: "#FFF6DF",
    },
    background: {
      default: "#F5F7FC",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#07123B",
      secondary: "#5D6888",
    },
    divider: "#DFE4F1",
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: "var(--font-geist-sans), Arial, sans-serif",
    h1: {
      fontSize: "clamp(2rem, 4vw, 3rem)",
      fontWeight: 720,
      lineHeight: 1.08,
      letterSpacing: "-0.035em",
    },
    h2: {
      fontSize: "1.25rem",
      fontWeight: 700,
      lineHeight: 1.25,
      letterSpacing: "-0.015em",
    },
    h3: {
      fontSize: "1rem",
      fontWeight: 700,
      lineHeight: 1.35,
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.55,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
    },
    button: {
      fontSize: "0.9375rem",
      fontWeight: 700,
      textTransform: "none",
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minWidth: 320,
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          minHeight: 48,
          borderRadius: 12,
          paddingInline: 22,
        },
        contained: {
          boxShadow: `0 10px 24px ${alpha(primary, 0.18)}`,
          "&:hover": {
            boxShadow: `0 12px 30px ${alpha(primary, 0.25)}`,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 8,
          borderRadius: 99,
          backgroundColor: "#E7EAF5",
        },
        bar: {
          borderRadius: 99,
        },
      },
    },
  },
});

export default theme;

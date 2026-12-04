import React, { type ReactNode, type ErrorInfo } from "react";
import { Box, Paper, Typography, Button } from "@mui/material";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    console.error("ErrorBoundary captured an error:", error);
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error("Erro capturado pelo ErrorBoundary:", error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 2,
            bgcolor: "background.default",
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: 2.5,
              border: "1px solid",
              borderColor: "divider",
              width: "100%",
              maxWidth: 420,
              textAlign: "center",
              bgcolor: "background.paper",
            }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                bgcolor: "warning.50",
                color: "warning.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
              }}
            >
              <AlertTriangle size={24} />
            </Box>

            <Typography
              variant="h6"
              fontWeight={600}
              color="text.primary"
              gutterBottom
            >
              Algo deu errado por aqui
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3, lineHeight: 1.6 }}
            >
              Ocorreu uma falha inesperada ao exibir esta tela. Atualize a
              página para retomar o uso normalmente.
            </Typography>

            <Button
              variant="contained"
              size="small"
              startIcon={<RefreshCw size={15} />}
              onClick={this.handleReload}
              fullWidth
              sx={{ fontWeight: 600, py: 0.9 }}
            >
              Recarregar página
            </Button>
          </Paper>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
import { useNotification, type Notification } from "@/context/NotificationContext";
import { X, CheckCircle2, Info, AlertTriangle, XCircle } from "lucide-react";
import { Box, Grow, IconButton, Stack, Typography } from "@mui/material";

const toastConfig = {
    success: {
        icon: CheckCircle2,
        paletteKey: "success" as const,
    },
    error: {
        icon: XCircle,
        paletteKey: "error" as const,
    },
    warning: {
        icon: AlertTriangle,
        paletteKey: "warning" as const,
    },
    info: {
        icon: Info,
        paletteKey: "primary" as const,
    },
};

export default function Toast() {
    const { notifications, removeNotification } = useNotification();

    if (notifications.length === 0) return null;

    return (
        <Stack
            spacing={1.25}
            sx={{
                position: "fixed",
                top: { xs: 12, sm: 16 },
                right: { xs: 12, sm: 16 },
                left: { xs: 12, sm: "auto" },
                zIndex: (theme) => theme.zIndex.snackbar,
                maxWidth: { xs: "none", sm: 380 },
            }}
        >
            {notifications.map(({ id, message, type }: Notification) => {
                const config = toastConfig[type] || toastConfig.info;
                const Icon = config.icon;
                const colorKey = config.paletteKey;

                return (
                    <Grow key={id} in timeout={220}>
                        <Box
                            role="status"
                            sx={(theme) => ({
                                display: "flex",
                                alignItems: "center",
                                gap: 1.25,
                                px: 1.75,
                                py: 1.25,
                                borderRadius: 2,
                                minWidth: { xs: 0, sm: 300 },
                                bgcolor: "background.paper",
                                border: "1px solid",
                                borderColor: "divider",
                                boxShadow:
                                    theme.palette.mode === "dark"
                                        ? "0 10px 28px rgba(0, 0, 0, 0.45)"
                                        : "0 8px 24px rgba(15, 23, 42, 0.08)",
                            })}
                        >
                            <Box
                                sx={{
                                    width: 30,
                                    height: 30,
                                    borderRadius: 1.5,
                                    bgcolor: `${colorKey}.50`,
                                    color: `${colorKey}.main`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                }}
                            >
                                <Icon size={17} strokeWidth={2.2} />
                            </Box>

                            <Typography
                                variant="body2"
                                sx={{
                                    flex: 1,
                                    fontWeight: 500,
                                    color: "text.primary",
                                    lineHeight: 1.4,
                                }}
                            >
                                {message}
                            </Typography>

                            <IconButton
                                onClick={() => removeNotification(id)}
                                size="small"
                                aria-label="Fechar notificação"
                                sx={{ color: "text.secondary", flexShrink: 0 }}
                            >
                                <X size={15} />
                            </IconButton>
                        </Box>
                    </Grow>
                );
            })}
        </Stack>
    );
}
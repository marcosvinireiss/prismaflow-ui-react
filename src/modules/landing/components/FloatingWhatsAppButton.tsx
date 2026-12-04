import { Box, Fab, Tooltip, Zoom } from "@mui/material";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../services/leadService";

export default function FloatingWhatsAppButton() {
    return (
        <Zoom in timeout={500}>
            <Box
                sx={{
                    position: "fixed",
                    bottom: { xs: 18, md: 26 },
                    right: { xs: 16, md: 26 },
                    zIndex: (theme) => theme.zIndex.speedDial,
                }}
            >
                <Tooltip title="Falar no WhatsApp" placement="left">
                    <Fab
                        component="a"
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Falar no WhatsApp"
                        sx={{
                            width: { xs: 50, md: 54 },
                            height: { xs: 50, md: 54 },
                            bgcolor: "#16a34a",
                            color: "#ffffff",
                            boxShadow: "0 8px 24px rgba(22, 163, 74, 0.32)",
                            "&:hover": {
                                bgcolor: "#15803d",
                                transform: "translateY(-2px)",
                            },
                            transition: "transform 0.2s ease, background-color 0.2s ease",
                        }}
                    >
                        <MessageCircle size={24} strokeWidth={2.2} />
                    </Fab>
                </Tooltip>
            </Box>
        </Zoom>
    );
}
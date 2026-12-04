import { Box, Typography } from "@mui/material";

interface EmptyStateProps {
    icon: React.ReactNode;
    title: string;
    description?: string;
}

export default function EmptyState({ icon, title, description }: EmptyStateProps) {
    return (
        <Box sx={{ textAlign: "center", py: 4, px: 2, color: "text.secondary" }}>
            <Box sx={{ "& svg": { fontSize: 36, opacity: 0.3 } }}>{icon}</Box>
            <Typography variant="body2" fontWeight={500} sx={{ mt: 1 }}>
                {title}
            </Typography>
            {description && (
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.25 }}>
                    {description}
                </Typography>
            )}
        </Box>
    );
}
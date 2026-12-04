import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { ArrowLeft, RefreshCw, Wrench } from "lucide-react";
import { useRouter } from "@/routes/hooks";

type MaintenanceProps = {
    title?: string;
    description?: string;
    onRefresh?: () => void;
    backUrl?: string;
};

export default function Maintenance({
    title = "Página em manutenção",
    description = "Estamos trabalhando para disponibilizar esta funcionalidade em breve.",
    onRefresh,
    backUrl,
}: MaintenanceProps) {
    const router = useRouter();

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                p: { xs: 3, sm: 5 },
                textAlign: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "75vh",
            }}
        >
            <Stack alignItems="center" spacing={2} maxWidth={420}>
                <Box
                    sx={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        bgcolor: "primary.50",
                        color: "primary.main",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <Wrench size={24} />
                </Box>

                <Typography variant="h6" fontWeight={600} color="text.primary">
                    {title}
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ lineHeight: 1.6 }}
                >
                    {description}
                </Typography>

                {(backUrl || onRefresh) && (
                    <Stack
                        direction="row"
                        spacing={1.25}
                        pt={1}
                        flexWrap="wrap"
                        justifyContent="center"
                    >
                        {backUrl && (
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<ArrowLeft size={15} />}
                                onClick={() => router.push(backUrl)}
                            >
                                Voltar
                            </Button>
                        )}

                        {onRefresh && (
                            <Button
                                size="small"
                                variant="contained"
                                startIcon={<RefreshCw size={15} />}
                                onClick={onRefresh}
                                sx={{ fontWeight: 600 }}
                            >
                                Tentar novamente
                            </Button>
                        )}
                    </Stack>
                )}
            </Stack>
        </Paper>
    );
}
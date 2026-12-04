import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Paper,
    Typography,
    Box,
    Stack,
    Divider,
} from "@mui/material";
import { Build, ExpandMore } from "@mui/icons-material";
import type { SaleServiceItem } from "../../types/salesTypes";

interface ServiceAccordionProps {
    services: SaleServiceItem[];
    expanded: boolean;
    onChange: (isExpanded: boolean) => void;
}

export default function ServiceAccordion({
    services,
    expanded,
    onChange,
}: ServiceAccordionProps) {
    const count = services?.length || 0;

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid",
                borderColor: "divider",
                borderRadius: 2,
                overflow: "hidden",
            }}
        >
            <Accordion
                disableGutters
                elevation={0}
                expanded={expanded}
                onChange={(_event, isExpanded) => onChange(isExpanded)}
            >
                <AccordionSummary expandIcon={<ExpandMore />}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
                        <Build fontSize="small" color="action" />
                        <Typography variant="subtitle1" fontWeight={600}>
                            Serviços
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            ({count})
                        </Typography>
                    </Box>
                </AccordionSummary>

                <AccordionDetails sx={{ p: 0, borderTop: "1px solid", borderColor: "divider" }}>
                    {count > 0 ? (
                        <Stack divider={<Divider />}>
                            {services.map((item) => (
                                <Box
                                    key={item.id}
                                    sx={{
                                        p: 2.5,
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "flex-start",
                                        gap: 2,
                                    }}
                                >
                                    <Box>
                                        <Typography variant="body1" fontWeight={600}>
                                            {item.service?.name || "Serviço não encontrado"}
                                        </Typography>
                                        {item.service?.description && (
                                            <Typography
                                                variant="caption"
                                                color="text.secondary"
                                                display="block"
                                                sx={{ mt: 0.25 }}
                                            >
                                                {item.service.description}
                                            </Typography>
                                        )}
                                    </Box>

                                    <Typography
                                        variant="subtitle1"
                                        fontWeight={700}
                                        color="primary.main"
                                        sx={{ flexShrink: 0 }}
                                    >
                                        {formatCurrency(item.service?.price ?? 0)}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>
                    ) : (
                        <Box sx={{ textAlign: "center", py: 4, px: 2, color: "text.secondary" }}>
                            <Build sx={{ fontSize: 36, opacity: 0.3 }} />
                            <Typography variant="body2" fontWeight={500} sx={{ mt: 1 }}>
                                Nenhum serviço vinculado
                            </Typography>
                        </Box>
                    )}
                </AccordionDetails>
            </Accordion>
        </Paper>
    );
}

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}
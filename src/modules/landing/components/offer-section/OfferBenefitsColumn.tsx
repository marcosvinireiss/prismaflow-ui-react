import { Chip, Divider, Stack, Typography } from "@mui/material";
import { CheckCircle2, Sparkles } from "lucide-react";
import {
    FOUNDERS_REMAINING_SLOTS,
    FOUNDERS_TOTAL_SLOTS,
    LAUNCH_YEAR,
} from "../../services/leadService";
import { FOUNDER_BENEFITS } from "./types";

export default function OfferBenefitsColumn() {
    return (
        <Stack spacing={2.5}>
            <Chip
                icon={<Sparkles size={14} />}
                label={`Turma Fundadora ${LAUNCH_YEAR} • ${FOUNDERS_REMAINING_SLOTS} de ${FOUNDERS_TOTAL_SLOTS} vagas disponíveis`}
                size="small"
                sx={{
                    alignSelf: "flex-start",
                    height: "auto",
                    py: 0.5,
                    px: 0.75,
                    bgcolor: "primary.50",
                    color: "primary.main",
                    border: "1px solid",
                    borderColor: "primary.200",
                    fontWeight: 600,
                    "& .MuiChip-label": {
                        whiteSpace: "normal",
                        lineHeight: 1.35,
                    },
                }}
            />

            <Typography
                variant="h2"
                sx={{
                    fontSize: { xs: "1.7rem", sm: "2.15rem", md: "2.45rem" },
                    fontWeight: 800,
                    lineHeight: 1.15,
                    letterSpacing: "-0.025em",
                }}
            >
                Entre no grupo das {FOUNDERS_TOTAL_SLOTS} primeiras óticas com
                condição de lançamento.
            </Typography>

            <Typography variant="body1" color="text.secondary" lineHeight={1.7}>
                Estou abrindo apenas {FOUNDERS_TOTAL_SLOTS} vagas nesta primeira fase
                para acompanhar cada implantação de perto, migrar seus dados antigos e
                ajustar cada detalhe à rotina da sua loja.
            </Typography>

            <Divider />

            <Stack spacing={1.5}>
                {FOUNDER_BENEFITS.map((benefit) => (
                    <Stack
                        key={benefit}
                        direction="row"
                        spacing={1.25}
                        alignItems="flex-start"
                    >
                        <CheckCircle2
                            size={18}
                            color="#16a34a"
                            style={{ marginTop: 2, flexShrink: 0 }}
                        />
                        <Typography
                            variant="body2"
                            fontWeight={500}
                            color="text.primary"
                            lineHeight={1.5}
                        >
                            {benefit}
                        </Typography>
                    </Stack>
                ))}
            </Stack>
        </Stack>
    );
}
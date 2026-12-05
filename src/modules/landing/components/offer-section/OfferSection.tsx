import { Box, Container, Grid, Paper } from "@mui/material";
import { useState } from "react";
import type { LeadPayload } from "../../services/leadService";
import OfferBenefitsColumn from "./OfferBenefitsColumn";
import OfferFormCard from "./OfferFormCard";
import OfferSuccessCard from "./OfferSuccessCard";

export default function OfferSection() {
    const [submittedLead, setSubmittedLead] = useState<LeadPayload | null>(null);

    return (
        <Box
            id="cadastro"
            component="section"
            sx={{
                py: { xs: 6, sm: 8, md: 11 },
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "background.default",
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
                    <Grid size={{ xs: 12, md: 6 }}>
                        <OfferBenefitsColumn />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 2.5, sm: 3.5, md: 4 },
                                borderRadius: 3,
                                border: "1px solid",
                                borderColor: "divider",
                                bgcolor: "background.paper",
                            }}
                        >
                            {!submittedLead ? (
                                <OfferFormCard onSuccess={setSubmittedLead} />
                            ) : (
                                <OfferSuccessCard
                                    lead={submittedLead}
                                    onReset={() => setSubmittedLead(null)}
                                />
                            )}
                        </Paper>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
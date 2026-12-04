import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Box,
    Container,
    Stack,
    Typography,
} from "@mui/material";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { FOUNDERS_TOTAL_SLOTS, LAUNCH_YEAR } from "../services/leadService";

const FAQ_ITEMS = [
    {
        question: "Como funciona o desconto vitalício para as 15 primeiras óticas?",
        answer: `As primeiras ${FOUNDERS_TOTAL_SLOTS} óticas que confirmarem participação na turma fundadora de ${LAUNCH_YEAR} garantem uma mensalidade reduzida congelada para sempre — enquanto mantiverem a assinatura ativa, nunca pagam o valor cheio de tabela.`,
    },
    {
        question: "Preciso instalar algum programa nos computadores da loja?",
        answer: "Não. Você acessa direto pelo navegador no computador, notebook ou celular, sem precisar instalar nada e sem risco de perder seus dados se o computador estragar.",
    },
    {
        question: "O sistema imprime carnê para crediário próprio?",
        answer: "Sim. Você parcela a venda no crediário próprio da ótica, acompanha quem pagou ou está em atraso e imprime o carnê em folha A4 já com a logomarca da sua loja.",
    },
    {
        question: "Serve para quem tem mais de uma loja?",
        answer: "Sim. Você acompanha cada loja separadamente ou juntas, controlando o que cada vendedor ou gerente pode acessar no sistema.",
    },
    {
        question: "Preencher o formulário gera alguma cobrança agora?",
        answer: "Nenhuma. O cadastro serve apenas para guardar seu lugar na fila das 15 vagas fundadoras e abrir uma conversa rápida pelo WhatsApp.",
    },
];

export default function FaqSection() {
    const [expanded, setExpanded] = useState<number | false>(0);

    return (
        <Box
            id="faq"
            component="section"
            sx={{ py: { xs: 6, sm: 8, md: 11 } }}
        >
            <Container maxWidth="md">
                <Stack
                    spacing={1.25}
                    textAlign={{ xs: "left", sm: "center" }}
                    maxWidth={600}
                    mx="auto"
                    mb={{ xs: 3.5, md: 5 }}
                >
                    <Typography
                        variant="caption"
                        fontWeight={700}
                        color="primary.main"
                        sx={{ textTransform: "uppercase", letterSpacing: 1 }}
                    >
                        Tire suas dúvidas
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "1.6rem", sm: "2rem" },
                            fontWeight: 800,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Perguntas frequentes
                    </Typography>
                </Stack>

                <Stack spacing={1.25}>
                    {FAQ_ITEMS.map((item, index) => (
                        <Accordion
                            key={item.question}
                            expanded={expanded === index}
                            onChange={(_, isExpanded) =>
                                setExpanded(isExpanded ? index : false)
                            }
                            elevation={0}
                            disableGutters
                            sx={{
                                border: "1px solid",
                                borderColor:
                                    expanded === index ? "primary.main" : "divider",
                                borderRadius: "12px !important",
                                bgcolor: "background.paper",
                                overflow: "hidden",
                                "&:before": { display: "none" },
                            }}
                        >
                            <AccordionSummary
                                expandIcon={<ChevronDown size={18} />}
                                sx={{ px: { xs: 2, sm: 2.5 }, py: 0.75 }}
                            >
                                <Typography variant="subtitle2" fontWeight={700}>
                                    {item.question}
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails
                                sx={{ px: { xs: 2, sm: 2.5 }, pb: 2.25, pt: 0 }}
                            >
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    lineHeight={1.65}
                                >
                                    {item.answer}
                                </Typography>
                            </AccordionDetails>
                        </Accordion>
                    ))}
                </Stack>
            </Container>
        </Box>
    );
}
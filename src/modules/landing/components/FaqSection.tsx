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
        answer: `As primeiras ${FOUNDERS_TOTAL_SLOTS} óticas que confirmarem participação na turma fundadora de ${LAUNCH_YEAR} garantem uma mensalidade reduzida vitalícia — ou seja, enquanto mantiverem a assinatura ativa, nunca pagarão o valor cheio de tabela.`,
    },
    {
        question: "Preciso instalar algum programa nos computadores da ótica?",
        answer: "Não. O PrismaFlow funciona 100% na nuvem diretamente pelo navegador, em computadores, notebooks ou tablets, com backup automático e acesso seguro de onde você estiver.",
    },
    {
        question: "O sistema emite carnê para crediário próprio?",
        answer: "Sim! Você pode parcelar vendas no crediário próprio da ótica, acompanhar parcelas pagas ou vencidas e imprimir carnês em folha A4 já personalizados com a logomarca da sua loja.",
    },
    {
        question: "Atende óticas com mais de uma loja (filiais)?",
        answer: "Sim. O PrismaFlow já possui estrutura multifilial e controle de permissões por perfil de usuário (administrador, gerente, vendedor), permitindo acompanhar cada unidade com clareza.",
    },
    {
        question: "Preencher o formulário gera algum compromisso financeiro agora?",
        answer: "Nenhum. O cadastro serve apenas para reservar sua prioridade na lista VIP de fundadores e liberar uma conversa direta pelo WhatsApp para apresentarmos o sistema.",
    },
];

export default function FaqSection() {
    const [expanded, setExpanded] = useState<number | false>(0);

    return (
        <Box id="faq" component="section" sx={{ py: { xs: 8, md: 11 } }}>
            <Container maxWidth="md">
                <Stack spacing={1.5} textAlign="center" maxWidth={600} mx="auto" mb={5}>
                    <Typography
                        variant="caption"
                        fontWeight={700}
                        color="primary.main"
                        sx={{ textTransform: "uppercase", letterSpacing: 1 }}
                    >
                        Perguntas Frequentes
                    </Typography>
                    <Typography
                        variant="h2"
                        sx={{
                            fontSize: { xs: "1.65rem", md: "2.1rem" },
                            fontWeight: 700,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        Dúvidas sobre o PrismaFlow
                    </Typography>
                </Stack>

                <Stack spacing={1.5}>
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
                                sx={{ px: 2.5, py: 0.75 }}
                            >
                                <Typography variant="subtitle2" fontWeight={700}>
                                    {item.question}
                                </Typography>
                            </AccordionSummary>
                            <AccordionDetails sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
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
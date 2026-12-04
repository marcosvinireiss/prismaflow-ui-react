import {
    Box,
    Button,
    Chip,
    Container,
    Divider,
    Grid,
    Link,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import {
    ArrowUpRight,
    CheckCircle2,
    Database,
    HeartHandshake,
    MapPin,
    MessageSquarePlus,
} from "lucide-react";
import { useState } from "react";
import {
    FOUNDER_PORTFOLIO_URL,
    FOUNDERS_TOTAL_SLOTS,
    LAUNCH_YEAR,
} from "../services/leadService";

const FOUNDER_COMMITMENTS = [
    {
        icon: Database,
        title: "Migração completa dos seus dados antigos",
        description:
            "Já fiz a migração inteira do banco antigo da Ótica Cristã preservando clientes, receitas e histórico. Você também terá esse apoio.",
    },
    {
        icon: HeartHandshake,
        title: "Suporte direto comigo, sem robô nem fila",
        description:
            "Quem responde suas dúvidas sou eu mesmo, alguém que cresceu vendo a rotina real de uma ótica de família.",
    },
    {
        icon: MessageSquarePlus,
        title: "Sistema moldado à rotina da sua loja",
        description:
            "Ouço de perto cada sugestão e ajuste para você nunca mais precisar improvisar anotações em campos errados.",
    },
];

export default function FounderStorySection() {
    const [photoError, setPhotoError] = useState(false);

    return (
        <Box
            id="criador"
            component="section"
            sx={{
                py: { xs: 6, sm: 8, md: 11 },
                borderTop: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={{ xs: 4, md: 6 }} alignItems="stretch">
                    {/* Coluna Esquerda: Retrato 9:16 centralizado no bloco em desktop */}
                    <Grid
                        size={{ xs: 12, md: 5 }}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Box
                            sx={{
                                width: "100%",
                                maxWidth: { xs: 340, sm: 380, md: 390 },
                            }}
                        >
                            <Paper
                                elevation={0}
                                sx={{
                                    borderRadius: 3,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.default",
                                    overflow: "hidden",
                                }}
                            >
                                {/* Container Proporção 9:16 */}
                                <Box
                                    sx={{
                                        position: "relative",
                                        width: "100%",
                                        aspectRatio: "9 / 16",
                                        bgcolor: "#0f172a",
                                        overflow: "hidden",
                                    }}
                                >
                                    {!photoError ? (
                                        <Box
                                            component="img"
                                            src="/images/marcos-reis.png"
                                            alt="Marcos Vinícius, criador do PrismaFlow"
                                            onError={() => setPhotoError(true)}
                                            sx={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                objectPosition: "center top",
                                                display: "block",
                                            }}
                                        />
                                    ) : (
                                        <Box
                                            sx={{
                                                width: "100%",
                                                height: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                color: "#f8fafc",
                                                fontSize: "2.5rem",
                                                fontWeight: 800,
                                            }}
                                        >
                                            MV
                                        </Box>
                                    )}

                                    {/* Legenda sutil sobre a base da foto */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            inset: 0,
                                            background:
                                                "linear-gradient(to top, rgba(9, 9, 11, 0.85) 0%, rgba(9, 9, 11, 0.2) 32%, transparent 60%)",
                                            display: "flex",
                                            flexDirection: "column",
                                            justifyContent: "flex-end",
                                            p: 2.5,
                                        }}
                                    >
                                        <Typography
                                            variant="subtitle1"
                                            fontWeight={700}
                                            sx={{ color: "#ffffff", lineHeight: 1.2 }}
                                        >
                                            Marcos Vinícius
                                        </Typography>
                                        <Typography
                                            variant="caption"
                                            sx={{ color: "rgba(255, 255, 255, 0.8)", mt: 0.25 }}
                                        >
                                            Criador do PrismaFlow • Sistemas de Informação (IFMA)
                                        </Typography>
                                    </Box>
                                </Box>

                                {/* Rodapé do Card do Criador */}
                                <Box sx={{ p: 2 }}>
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        justifyContent="space-between"
                                        spacing={1}
                                    >
                                        <Stack direction="row" alignItems="center" spacing={0.75}>
                                            <MapPin size={14} color="#2563eb" />
                                            <Typography
                                                variant="caption"
                                                fontWeight={600}
                                                color="text.secondary"
                                            >
                                                São Luís, Maranhão
                                            </Typography>
                                        </Stack>

                                        <Button
                                            component="a"
                                            href={FOUNDER_PORTFOLIO_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            size="small"
                                            variant="text"
                                            endIcon={<ArrowUpRight size={14} />}
                                            sx={{
                                                fontWeight: 600,
                                                fontSize: "0.78rem",
                                                px: 1,
                                                minWidth: "auto",
                                            }}
                                        >
                                            Ver portfólio
                                        </Button>
                                    </Stack>
                                </Box>
                            </Paper>
                        </Box>
                    </Grid>

                    {/* Coluna Direita: A História Real + Compromisso */}
                    <Grid size={{ xs: 12, md: 7 }}>
                        <Stack spacing={2.5}>
                            <Chip
                                label="De dentro de uma ótica de família para a sua"
                                size="small"
                                sx={{
                                    alignSelf: "flex-start",
                                    bgcolor: "primary.50",
                                    color: "primary.main",
                                    border: "1px solid",
                                    borderColor: "primary.200",
                                    fontWeight: 600,
                                }}
                            />

                            <Typography
                                variant="h2"
                                sx={{
                                    fontSize: { xs: "1.65rem", sm: "2.05rem", md: "2.35rem" },
                                    fontWeight: 800,
                                    lineHeight: 1.18,
                                    letterSpacing: "-0.025em",
                                }}
                            >
                                “Estuda pra ser doutor.” Eu não virei médico, mas criei este
                                sistema para retribuir tudo o que meus pais construíram.
                            </Typography>

                            <Stack
                                spacing={2}
                                sx={{
                                    color: "text.secondary",
                                    fontSize: { xs: "0.95rem", md: "1rem" },
                                    lineHeight: 1.75,
                                }}
                            >
                                <Typography variant="body1" color="inherit" lineHeight={1.75}>
                                    Meus pais saíram do interior do Maranhão, meu pai de São João
                                    Batista e minha mãe de Presidente Dutra, tentando construir uma
                                    vida digna em São Luís. Minha mãe aprendeu o ofício trabalhando
                                    na ótica do meu tio e, em <strong>2009</strong>, meu pai e ela
                                    abriram juntos a{" "}
                                    <Link
                                        href="https://www.instagram.com/oticacristaslz/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="hover"
                                        sx={{
                                            color: "primary.main",
                                            fontWeight: 700,
                                        }}
                                    >
                                        Ótica Cristã
                                    </Link>
                                    .
                                </Typography>

                                <Typography variant="body1" color="inherit" lineHeight={1.75}>
                                    Eles sempre abriram mão de tudo para que eu e meu irmão
                                    pudéssemos focar nos estudos. Com esse apoio dentro de casa,
                                    passei em{" "}
                                    <strong>1º lugar em Sistemas de Informação no IFMA</strong>{" "}
                                    <Box
                                        component="span"
                                        sx={{
                                            fontStyle: "italic",
                                            color: "text.primary",
                                            bgcolor: "action.hover",
                                            px: 0.85,
                                            py: 0.2,
                                            borderRadius: 1,
                                            fontSize: "0.92em",
                                        }}
                                    >
                                        (e, para alegria deles, meu irmão realmente virou doutor)
                                    </Box>
                                    . Enquanto eu aprendia a programar, via meu pai enfrentar dores de
                                    cabeça diárias no balcão com um programa antigo que travava,
                                    gerava furos de caixa e não tinha suporte. Chegou ao ponto de ele
                                    precisar{" "}
                                    <Box
                                        component="span"
                                        sx={{ color: "text.primary", fontWeight: 600 }}
                                    >
                                        anotar observações da vendas dentro do campo de e-mail do cliente
                                    </Box>{" "}
                                    porque o sistema não tinha espaço para registrar o que ele
                                    precisava.
                                </Typography>

                                <Typography variant="body1" color="inherit" lineHeight={1.75}>
                                    Quando ele procurou uma alternativa moderna, encontrou
                                    mensalidades pesadas demais para uma ótica enxuta. Foi o mesmo
                                    motivo que levou a prima do meu pai, dona da{" "}
                                    <Link
                                        href="https://www.instagram.com/oticareisslz/"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        underline="hover"
                                        sx={{
                                            color: "primary.main",
                                            fontWeight: 700,
                                        }}
                                    >
                                        Ótica Reis
                                    </Link>
                                    , a cancelar o sistema que usava depois de aumentos abusivos. Foi
                                    assim que nasceu o{" "}
                                    <Box
                                        component="span"
                                        sx={{ color: "text.primary", fontWeight: 600 }}
                                    >
                                        PrismaFlow
                                    </Box>
                                    , que hoje já roda todos os dias nas duas lojas.
                                </Typography>
                            </Stack>

                            <Divider sx={{ my: 0.5 }} />

                            {/* Compromisso Pessoal com os 15 Fundadores */}
                            <Box>
                                <Typography
                                    variant="subtitle2"
                                    fontWeight={800}
                                    color="text.primary"
                                    mb={2}
                                >
                                    Meu compromisso pessoal com as {FOUNDERS_TOTAL_SLOTS} óticas
                                    fundadoras ({LAUNCH_YEAR}):
                                </Typography>

                                <Stack spacing={1.75}>
                                    {FOUNDER_COMMITMENTS.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <Stack
                                                key={item.title}
                                                direction="row"
                                                spacing={1.5}
                                                alignItems="flex-start"
                                            >
                                                <Box
                                                    sx={{
                                                        mt: 0.25,
                                                        width: 30,
                                                        height: 30,
                                                        borderRadius: 1.5,
                                                        bgcolor: "primary.50",
                                                        color: "primary.main",
                                                        display: "flex",
                                                        alignItems: "center",
                                                        justifyContent: "center",
                                                        flexShrink: 0,
                                                    }}
                                                >
                                                    <Icon size={16} />
                                                </Box>
                                                <Box>
                                                    <Typography
                                                        variant="body2"
                                                        fontWeight={700}
                                                        color="text.primary"
                                                    >
                                                        {item.title}
                                                    </Typography>
                                                    <Typography
                                                        variant="body2"
                                                        color="text.secondary"
                                                        lineHeight={1.6}
                                                    >
                                                        {item.description}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        );
                                    })}
                                </Stack>
                            </Box>

                            {/* Frase de Fechamento + Portfólio */}
                            <Box
                                sx={{
                                    p: 2.25,
                                    borderRadius: 2,
                                    border: "1px solid",
                                    borderColor: "primary.200",
                                    bgcolor: "primary.50",
                                    display: "flex",
                                    flexDirection: { xs: "column", sm: "row" },
                                    alignItems: { xs: "flex-start", sm: "center" },
                                    justifyContent: "space-between",
                                    gap: 1.5,
                                }}
                            >
                                <Stack direction="row" spacing={1.25} alignItems="center">
                                    <CheckCircle2
                                        size={18}
                                        color="#2563eb"
                                        style={{ flexShrink: 0 }}
                                    />
                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                        color="text.primary"
                                    >
                                        Não quero apenas te vender um programa. Quero resolver a
                                        gestão da sua ótica de verdade.
                                    </Typography>
                                </Stack>

                                <Button
                                    component="a"
                                    href={FOUNDER_PORTFOLIO_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    size="small"
                                    variant="outlined"
                                    endIcon={<ArrowUpRight size={15} />}
                                    sx={{
                                        bgcolor: "background.paper",
                                        fontWeight: 600,
                                        flexShrink: 0,
                                        width: { xs: "100%", sm: "auto" },
                                    }}
                                >
                                    Conhecer meu trabalho
                                </Button>
                            </Box>
                        </Stack>
                    </Grid>
                </Grid>
            </Container>
        </Box>
    );
}
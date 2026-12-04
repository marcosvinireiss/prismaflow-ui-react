import {
    Box,
    Button,
    TextField,
    Paper,
    Stack,
    Typography,
    FormControlLabel,
    Checkbox,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    MenuItem,
    Select,
    InputAdornment,
    IconButton,
    Tooltip,
    CircularProgress,
} from "@mui/material";
import { Eye, EyeOff, Sun, Moon, Building2, ArrowRight } from "lucide-react";
import { Controller } from "react-hook-form";
import useThemeMode from "@/context/theme/useThemeMode";
import { useLoginPageController } from "../hooks/useLoginPageController";

export default function LoginPage() {
    const { mode, toggleMode } = useThemeMode();
    const {
        control,
        handleSubmit,
        branches,
        selectedBranch,
        setSelectedBranch,
        openBranchModal,
        setOpenBranchModal,
        showPassword,
        setShowPassword,
        isPending,
        handleBranchSelection,
        onSubmit,
    } = useLoginPageController();

    return (
        <>
            {/* Modal de Seleção de Filial */}
            <Dialog
                open={openBranchModal}
                onClose={() => setOpenBranchModal(false)}
                maxWidth="xs"
                fullWidth
                PaperProps={{ sx: { borderRadius: 2 } }}
            >
                <DialogTitle sx={{ pb: 1, pt: 2.5, px: 2.5 }}>
                    <Stack direction="row" alignItems="center" spacing={1.25}>
                        <Box
                            sx={{
                                width: 34,
                                height: 34,
                                borderRadius: "50%",
                                bgcolor: "primary.50",
                                color: "primary.main",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                            }}
                        >
                            <Building2 size={17} />
                        </Box>
                        <Box>
                            <Typography variant="subtitle1" fontWeight={600} lineHeight={1.2}>
                                Selecione a filial
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Escolha a unidade para acessar o sistema
                            </Typography>
                        </Box>
                    </Stack>
                </DialogTitle>

                <DialogContent sx={{ pt: 2, pb: 2, px: 2.5 }}>
                    <Select
                        size="small"
                        value={selectedBranch}
                        onChange={(e) => setSelectedBranch(e.target.value)}
                        fullWidth
                        displayEmpty
                    >
                        <MenuItem disabled value="">
                            Escolha uma filial...
                        </MenuItem>
                        {branches.map((b) => (
                            <MenuItem key={b.id} value={b.id}>
                                {b.name}
                            </MenuItem>
                        ))}
                    </Select>
                </DialogContent>

                <DialogActions sx={{ px: 2.5, pb: 2.5, pt: 0, gap: 1 }}>
                    <Button
                        size="small"
                        variant="outlined"
                        onClick={() => setOpenBranchModal(false)}
                    >
                        Cancelar
                    </Button>
                    <Button
                        size="small"
                        variant="contained"
                        onClick={handleBranchSelection}
                        disabled={!selectedBranch}
                    >
                        Confirmar
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Card Principal de Login */}
            <Paper
                elevation={0}
                sx={{
                    display: "flex",
                    flexDirection: { xs: "column", md: "row" },
                    width: { xs: "100%", sm: 460, md: 840 },
                    maxWidth: "95%",
                    minHeight: { xs: "auto", md: 480 },
                    borderRadius: 3,
                    border: "1px solid",
                    borderColor: "divider",
                    overflow: "hidden",
                    mx: "auto",
                    bgcolor: "background.paper",
                    boxShadow: (theme) =>
                        theme.palette.mode === "dark"
                            ? "0 20px 40px rgba(0, 0, 0, 0.45)"
                            : "0 12px 32px rgba(15, 23, 42, 0.08)",
                }}
            >
                {/* Lado Esquerdo (Institucional / Marca) */}
                <Box
                    sx={{
                        flex: 1,
                        position: "relative",
                        backgroundImage:
                            'linear-gradient(160deg, rgba(15, 23, 42, 0.86) 0%, rgba(30, 58, 138, 0.82) 100%), url("/images/bg_black_layout_dark.webp")',
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        color: "#ffffff",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        alignItems: { xs: "center", md: "flex-start" },
                        textAlign: { xs: "center", md: "left" },
                        gap: 3,
                        p: { xs: 4, md: 5 },
                    }}
                >
                    <Box>
                        <img
                            src="/images/logo_prismaflow_dark.webp"
                            alt="Logo PrismaFlow"
                            style={{ height: 42, objectFit: "contain" }}
                        />
                    </Box>

                    <Box>
                        <Typography
                            variant="h4"
                            fontWeight={700}
                            sx={{
                                color: "#ffffff",
                                fontSize: { xs: "1.45rem", md: "1.85rem" },
                                lineHeight: 1.25,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            Olá, bem-vindo ao PrismaFlow!
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                mt: 1.5,
                                lineHeight: 1.6,
                                color: "rgba(255, 255, 255, 0.82)",
                            }}
                        >
                            Organize sua ótica com clareza e fluidez. Faça login para
                            acessar sua gestão integrada.
                        </Typography>
                    </Box>

                    <Typography
                        variant="caption"
                        sx={{
                            display: { xs: "none", md: "block" },
                            color: "rgba(255, 255, 255, 0.55)",
                        }}
                    >
                        Gestão óptica completa • Vendas, Receitas e Financeiro
                    </Typography>
                </Box>

                {/* Lado Direito (Formulário) */}
                <Box
                    sx={{
                        flex: 1,
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        p: { xs: 3.5, sm: 4.5, md: 5 },
                        bgcolor: "background.paper",
                    }}
                >
                    {/* Botão de Alternar Tema */}
                    <Box sx={{ position: "absolute", top: 16, right: 16 }}>
                        <Tooltip title={mode === "light" ? "Modo escuro" : "Modo claro"}>
                            <IconButton
                                size="small"
                                onClick={toggleMode}
                                aria-label="Alternar tema"
                                sx={{
                                    width: 34,
                                    height: 34,
                                    border: "1px solid",
                                    borderColor: "divider",
                                    bgcolor: "background.default",
                                }}
                            >
                                {mode === "dark" ? (
                                    <Sun size={17} strokeWidth={1.9} />
                                ) : (
                                    <Moon size={17} strokeWidth={1.9} />
                                )}
                            </IconButton>
                        </Tooltip>
                    </Box>

                    <Box sx={{ width: "100%", maxWidth: 340, mx: "auto" }}>
                        <Box mb={3}>
                            <Typography variant="h5" fontWeight={700} color="text.primary">
                                Entrar
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                Informe suas credenciais para continuar
                            </Typography>
                        </Box>

                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Stack spacing={2}>
                                <Controller
                                    name="email"
                                    control={control}
                                    rules={{
                                        required: "E-mail é obrigatório",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "E-mail inválido",
                                        },
                                    }}
                                    render={({ field, fieldState }) => (
                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="E-mail"
                                            placeholder="seuemail@otica.com"
                                            variant="outlined"
                                            size="small"
                                            autoComplete="email"
                                            error={!!fieldState.error}
                                            helperText={fieldState.error?.message}
                                        />
                                    )}
                                />

                                <Controller
                                    name="password"
                                    control={control}
                                    rules={{ required: "Senha é obrigatória" }}
                                    render={({ field, fieldState }) => (
                                        <TextField
                                            {...field}
                                            fullWidth
                                            label="Senha"
                                            type={showPassword ? "text" : "password"}
                                            variant="outlined"
                                            size="small"
                                            autoComplete="current-password"
                                            error={!!fieldState.error}
                                            helperText={fieldState.error?.message}
                                            InputProps={{
                                                endAdornment: (
                                                    <InputAdornment position="end">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => setShowPassword((v) => !v)}
                                                            edge="end"
                                                            aria-label="Mostrar ou ocultar senha"
                                                        >
                                                            {showPassword ? (
                                                                <EyeOff size={17} />
                                                            ) : (
                                                                <Eye size={17} />
                                                            )}
                                                        </IconButton>
                                                    </InputAdornment>
                                                ),
                                            }}
                                        />
                                    )}
                                />

                                <Controller
                                    name="rememberMe"
                                    control={control}
                                    render={({ field }) => (
                                        <FormControlLabel
                                            sx={{ ml: -0.75 }}
                                            control={
                                                <Checkbox
                                                    size="small"
                                                    checked={field.value}
                                                    onChange={(e) => field.onChange(e.target.checked)}
                                                />
                                            }
                                            label={
                                                <Typography variant="body2" color="text.secondary">
                                                    Lembrar-me neste dispositivo
                                                </Typography>
                                            }
                                        />
                                    )}
                                />

                                <Button
                                    type="submit"
                                    fullWidth
                                    variant="contained"
                                    disabled={isPending}
                                    endIcon={
                                        isPending ? (
                                            <CircularProgress size={16} color="inherit" />
                                        ) : (
                                            <ArrowRight size={16} />
                                        )
                                    }
                                    sx={{
                                        py: 1.1,
                                        fontWeight: 600,
                                        mt: 0.5,
                                    }}
                                >
                                    {isPending ? "Entrando..." : "Avançar"}
                                </Button>
                            </Stack>
                        </form>
                    </Box>
                </Box>
            </Paper>
        </>
    );
}
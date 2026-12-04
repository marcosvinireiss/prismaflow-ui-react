import {
    Box,
    Button,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Tooltip,
    Typography,
} from "@mui/material";
import { ArrowLeft, RefreshCw, Plus, Search, X } from "lucide-react";
import { useState, useEffect, type ReactNode } from "react";
import { useDebouncedValue } from "@/hooks/useDebouncedSearch";
import { useRouter } from "@/routes/hooks";

type PFTopToolbarProps = {
    title: string;
    onSearch?: (value: string) => void;
    onRefresh?: () => void;
    onAdd?: () => void;
    addLabel?: string;
    backUrl?: string;
    actionsExtra?: ReactNode;
    filters?: ReactNode;
};

export default function TopToolbar({
    title,
    onSearch,
    onRefresh,
    onAdd,
    addLabel = "Adicionar novo",
    backUrl,
    actionsExtra,
    filters,
}: PFTopToolbarProps) {
    const router = useRouter();
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebouncedValue(search, 400);

    useEffect(() => {
        if (debouncedSearch !== undefined) {
            onSearch?.(debouncedSearch);
        }
    }, [debouncedSearch, onSearch]);

    const handleClearSearch = () => {
        setSearch("");
        onSearch?.("");
    };

    return (
        <Box
            sx={{
                display: "flex",
                flexDirection: { xs: "column", md: "row" },
                alignItems: { xs: "stretch", md: "center" },
                justifyContent: "space-between",
                gap: 2,
                mb: 3,
            }}
        >
            {/* Esquerda: Voltar + Título */}
            <Stack direction="row" alignItems="center" spacing={1.25}>
                <Tooltip title="Voltar">
                    <IconButton
                        size="small"
                        onClick={() => (backUrl ? router.push(backUrl) : router.back())}
                        sx={{
                            border: "1px solid",
                            borderColor: "divider",
                            bgcolor: "background.paper",
                        }}
                    >
                        <ArrowLeft size={18} />
                    </IconButton>
                </Tooltip>

                <Typography variant="h5" fontWeight={600} lineHeight={1.2}>
                    {title}
                </Typography>
            </Stack>

            {/* Direita: Filtros + Busca + Ações */}
            <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "stretch", sm: "center" }}
                flexWrap="wrap"
                useFlexGap
                spacing={1}
            >
                {filters}

                {onSearch && (
                    <TextField
                        size="small"
                        placeholder="Pesquisar..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        sx={{
                            minWidth: { sm: 220 },
                            bgcolor: "background.paper",
                            borderRadius: 1,
                        }}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search size={16} style={{ opacity: 0.55 }} />
                                </InputAdornment>
                            ),
                            endAdornment: search ? (
                                <InputAdornment position="end">
                                    <IconButton
                                        size="small"
                                        edge="end"
                                        aria-label="Limpar pesquisa"
                                        onClick={handleClearSearch}
                                    >
                                        <X size={14} />
                                    </IconButton>
                                </InputAdornment>
                            ) : null,
                        }}
                    />
                )}

                {actionsExtra}

                {onRefresh && (
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<RefreshCw size={15} />}
                        onClick={onRefresh}
                        sx={{
                            bgcolor: "background.paper",
                            whiteSpace: "nowrap",
                        }}
                    >
                        Atualizar
                    </Button>
                )}

                {onAdd && (
                    <Button
                        size="small"
                        variant="contained"
                        startIcon={<Plus size={16} />}
                        onClick={onAdd}
                        sx={{ whiteSpace: "nowrap" }}
                    >
                        {addLabel}
                    </Button>
                )}
            </Stack>
        </Box>
    );
}
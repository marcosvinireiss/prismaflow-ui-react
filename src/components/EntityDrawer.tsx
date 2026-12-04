import {
    Drawer,
    Box,
    Typography,
    IconButton,
    Button,
    Divider,
    Stack,
} from "@mui/material";
import { X, Pencil, Trash2, Plus } from "lucide-react";

export type DrawerMode = "create" | "edit" | "view";

interface EntityDrawerProps {
    open: boolean;
    title: string;
    mode: DrawerMode;
    onClose: () => void;
    onEdit?: () => void;
    onDelete?: () => void;
    onCreateNew?: () => void;
    createNewLabel?: string;
    extraActions?: React.ReactNode;
    width?: { xs?: string | number; sm?: string | number; md?: string | number };
    children: React.ReactNode;
}

export default function EntityDrawer({
    open,
    title,
    mode,
    onClose,
    onEdit,
    onDelete,
    onCreateNew,
    createNewLabel = "Adicionar novo",
    extraActions,
    width = { xs: "100%", sm: 480, md: 520 },
    children,
}: EntityDrawerProps) {
    const isView = mode === "view";

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            ModalProps={{ keepMounted: true }}
            PaperProps={{
                sx: {
                    width,
                    maxWidth: "100vw",
                    display: "flex",
                    flexDirection: "column",
                },
            }}
        >
            {/* Header Padrão */}
            <Box
                sx={{
                    px: { xs: 2, sm: 3 },
                    py: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                }}
            >
                <Typography variant="h6" fontWeight={600}>
                    {title}
                </Typography>

                <IconButton onClick={onClose} size="small">
                    <X size={20} />
                </IconButton>
            </Box>

            {/* Conteúdo Principal */}
            <Box
                sx={{
                    flexGrow: 1,
                    overflowY: "auto",
                    p: { xs: 2, sm: 3 },
                }}
            >
                {isView ? (
                    <Box>
                        {/* Barra de Ações */}
                        {(onEdit || onDelete || extraActions) && (
                            <>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    flexWrap="wrap"
                                    gap={1}
                                    mb={2.5}
                                >
                                    <Stack direction="row" spacing={1} alignItems="center">
                                        {onEdit && (
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={<Pencil size={14} />}
                                                onClick={onEdit}
                                            >
                                                Editar
                                            </Button>
                                        )}
                                        {extraActions}
                                    </Stack>

                                    {onDelete && (
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="error"
                                            startIcon={<Trash2 size={14} />}
                                            onClick={onDelete}
                                        >
                                            Remover
                                        </Button>
                                    )}
                                </Stack>

                                <Divider sx={{ mb: 2.5 }} />
                            </>
                        )}

                        {/* Conteúdo da Entidade */}
                        {children}

                        {/* Botão de Adicionar Novo */}
                        {onCreateNew && (
                            <>
                                <Divider sx={{ my: 3 }} />

                                <Button
                                    variant="contained"
                                    fullWidth
                                    startIcon={<Plus size={16} />}
                                    onClick={onCreateNew}
                                >
                                    {createNewLabel}
                                </Button>
                            </>
                        )}
                    </Box>
                ) : (
                    children
                )}
            </Box>
        </Drawer>
    );
}
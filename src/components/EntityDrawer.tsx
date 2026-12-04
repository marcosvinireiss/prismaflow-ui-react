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
                    width: { xs: "100%", sm: 480, md: 520 },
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
                        {(onEdit || onDelete) && (
                            <>
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                    mb={2.5}
                                >
                                    {onEdit ? (
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            startIcon={<Pencil size={14} />}
                                            onClick={onEdit}
                                        >
                                            Editar
                                        </Button>
                                    ) : (
                                        <Box />
                                    )}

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
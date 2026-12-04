import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Stack,
    Typography,
} from "@mui/material";
import { AlertTriangle, X } from "lucide-react";

type ConfirmCloseDialogProps = {
    open: boolean;
    onSaveAndClose: () => void;
    onCloseWithoutSaving: () => void;
    onCancel: () => void;
};

export default function ConfirmCloseDialog({
    open,
    onSaveAndClose,
    onCloseWithoutSaving,
    onCancel,
}: ConfirmCloseDialogProps) {
    return (
        <Dialog
            open={open}
            onClose={onCancel}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                elevation: 0,
                sx: {
                    borderRadius: 2.5,
                    border: "1px solid",
                    borderColor: "divider",
                },
            }}
        >
            <DialogTitle sx={{ pb: 1.5, pt: 2.25, px: 2.5 }}>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    spacing={1.5}
                >
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box
                            sx={{
                                width: 36,
                                height: 36,
                                borderRadius: "50%",
                                bgcolor: "warning.50",
                                color: "warning.main",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                            }}
                        >
                            <AlertTriangle size={18} />
                        </Box>
                        <Typography variant="subtitle1" fontWeight={600}>
                            Alterações não salvas
                        </Typography>
                    </Stack>

                    <IconButton
                        size="small"
                        onClick={onCancel}
                        aria-label="Fechar"
                        sx={{ color: "text.secondary" }}
                    >
                        <X size={16} />
                    </IconButton>
                </Stack>
            </DialogTitle>

            <DialogContent sx={{ px: 2.5, py: 1 }}>
                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                    Você preencheu informações que ainda não foram salvas. Deseja guardar
                    como rascunho antes de sair?
                </Typography>
            </DialogContent>

            <DialogActions
                sx={{
                    px: 2.5,
                    pb: 2.25,
                    pt: 1.5,
                    gap: 1,
                    flexWrap: "wrap",
                }}
            >
                <Button
                    size="small"
                    variant="outlined"
                    onClick={onCancel}
                    sx={{ color: "text.secondary", borderColor: "divider" }}
                >
                    Continuar editando
                </Button>
                <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    onClick={onCloseWithoutSaving}
                >
                    Descartar
                </Button>
                <Button
                    size="small"
                    variant="contained"
                    onClick={onSaveAndClose}
                    sx={{ fontWeight: 600 }}
                >
                    Salvar rascunho
                </Button>
            </DialogActions>
        </Dialog>
    );
}
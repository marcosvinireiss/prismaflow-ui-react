import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    CircularProgress,
    Box,
    Stack,
    IconButton,
} from "@mui/material";
import { AlertTriangle, X } from "lucide-react";

type PFConfirmDialogProps = {
    open: boolean;
    title: string;
    description?: string;
    onCancel: () => void;
    onConfirm: () => void | Promise<void>;
    loading?: boolean;
    confirmLabel?: string;
    loadingLabel?: string;
    cancelLabel?: string;
    severity?: "error" | "warning" | "primary";
};

export default function ConfirmDialog({
    open,
    title,
    description,
    onCancel,
    onConfirm,
    loading = false,
    confirmLabel = "Confirmar",
    loadingLabel = "Excluindo...",
    cancelLabel = "Cancelar",
    severity = "error",
}: PFConfirmDialogProps) {
    return (
        <Dialog
            open={open}
            onClose={() => !loading && onCancel()}
            maxWidth="xs"
            fullWidth
            PaperProps={{
                sx: { borderRadius: 2 },
            }}
        >
            <DialogTitle sx={{ pb: 1, pt: 2.5, px: 2.5 }}>
                <Stack direction="row" alignItems="flex-start" justifyContent="space-between" gap={1.5}>
                    <Stack direction="row" alignItems="center" spacing={1.5}>
                        <Box
                            sx={{
                                width: 36,
                                height: 36,
                                borderRadius: "50%",
                                bgcolor: `${severity}.50`,
                                color: `${severity}.main`,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                            }}
                        >
                            <AlertTriangle size={18} />
                        </Box>

                        <Typography variant="subtitle1" fontWeight={600} lineHeight={1.3}>
                            {title}
                        </Typography>
                    </Stack>

                    <IconButton
                        size="small"
                        onClick={onCancel}
                        disabled={loading}
                        sx={{ mt: -0.5, mr: -0.5 }}
                    >
                        <X size={18} />
                    </IconButton>
                </Stack>
            </DialogTitle>

            {description && (
                <DialogContent sx={{ pt: 1, pb: 2, px: 2.5 }}>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ pl: { sm: 6.25 } }}
                    >
                        {description}
                    </Typography>
                </DialogContent>
            )}

            <DialogActions
                sx={{
                    px: 2.5,
                    pb: 2.5,
                    pt: description ? 1 : 2,
                    gap: 1,
                    flexDirection: { xs: "column-reverse", sm: "row" },
                    "& > .MuiButton-root": {
                        width: { xs: "100%", sm: "auto" },
                        m: 0,
                    },
                }}
            >
                <Button
                    size="small"
                    onClick={onCancel}
                    variant="outlined"
                    disabled={loading}
                >
                    {cancelLabel}
                </Button>
                <Button
                    size="small"
                    onClick={onConfirm}
                    color={severity}
                    variant="contained"
                    disabled={loading}
                    startIcon={
                        loading ? <CircularProgress size={15} color="inherit" /> : undefined
                    }
                >
                    {loading ? loadingLabel : confirmLabel}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
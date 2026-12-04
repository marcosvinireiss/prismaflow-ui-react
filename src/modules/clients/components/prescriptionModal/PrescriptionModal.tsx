import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Button,
    Stack,
    Typography,
} from "@mui/material";
import { X, Save, Trash2, Plus } from "lucide-react";
import { useState } from "react";
import { usePrescriptionModalController } from "../../hooks/usePrescriptionModalController";
import type { Prescription } from "../../types/prescriptionTypes";
import PrescriptionForm from "./PrescriptionForm";
import PrescriptionView from "./PrescriptionView";
import ConfirmCloseDialog from "@/components/ConfirmCloseDialog";

type PrescriptionModalProps = {
    open: boolean;
    mode: "create" | "edit" | "view";
    clientId: number | null;
    prescription?: Prescription | null;
    onClose: () => void;
    onCreated?: (prescription: Prescription) => void;
    onUpdated?: (prescription: Prescription) => void;
    onEdit?: () => void;
    onDelete?: (prescription: Prescription) => void;
    onCreateNew?: () => void;
};

export default function PrescriptionModal({
    open,
    mode,
    clientId,
    prescription,
    onClose,
    onCreated,
    onUpdated,
    onEdit,
    onDelete,
    onCreateNew,
}: PrescriptionModalProps) {
    const controller = usePrescriptionModalController({
        open,
        mode,
        clientId,
        prescription,
        onCreated: onCreated ?? (() => { }),
        onUpdated: onUpdated ?? (() => { }),
    });

    const [showConfirmDialog, setShowConfirmDialog] = useState(false);

    const getTitle = () => {
        if (controller.isCreate) return "Nova Receita";
        if (controller.isEdit) return "Editar Receita";
        return "Detalhes da Receita";
    };

    const handleClose = () => {
        if (controller.hasUnsavedChanges && !controller.isView) {
            setShowConfirmDialog(true);
        } else {
            onClose();
        }
    };

    const handleDialogClose = (_event: object, reason: string) => {
        if (reason === "backdropClick" || reason === "escapeKeyDown") {
            handleClose();
        }
    };

    const handleSaveAndClose = () => {
        controller.saveDraft();
        setShowConfirmDialog(false);
        onClose();
    };

    const handleCloseWithoutSaving = () => {
        controller.clearDraft();
        setShowConfirmDialog(false);
        onClose();
    };

    const handleCancelClose = () => {
        setShowConfirmDialog(false);
    };

    const showViewFooter = controller.isView && !!prescription && !!onCreateNew;

    return (
        <>
            <Dialog
                open={open}
                onClose={handleDialogClose}
                fullWidth
                maxWidth="md"
                PaperProps={{ sx: { borderRadius: 2 } }}
            >
                <DialogTitle
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 2,
                        py: 2,
                        px: 3,
                    }}
                >
                    <Typography variant="h6" fontWeight={600} lineHeight={1.2}>
                        {getTitle()}
                    </Typography>

                    {/* Botões de Rascunho + Fechar */}
                    <Stack direction="row" spacing={1} alignItems="center">
                        {!controller.isView && (
                            <>
                                {controller.hasDraft && (
                                    <Button
                                        size="small"
                                        variant="outlined"
                                        color="error"
                                        startIcon={<Trash2 size={15} />}
                                        onClick={controller.clearDraft}
                                    >
                                        Limpar
                                    </Button>
                                )}
                                <Button
                                    size="small"
                                    variant="outlined"
                                    startIcon={<Save size={15} />}
                                    onClick={controller.saveDraft}
                                >
                                    Salvar Rascunho
                                </Button>
                            </>
                        )}
                        <IconButton size="small" onClick={handleClose}>
                            <X size={18} />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <DialogContent dividers sx={{ p: { xs: 2, sm: 3 } }}>
                    {controller.isView && prescription ? (
                        <PrescriptionView
                            prescription={prescription}
                            onEdit={onEdit}
                            onDelete={onDelete}
                        />
                    ) : (
                        <PrescriptionForm
                            controller={controller}
                            onClose={handleClose}
                        />
                    )}
                </DialogContent>

                {showViewFooter && (
                    <DialogActions sx={{ px: 3, py: 2 }}>
                        <Button
                            fullWidth
                            variant="contained"
                            startIcon={<Plus size={16} />}
                            onClick={onCreateNew}
                        >
                            Nova Receita
                        </Button>
                    </DialogActions>
                )}
            </Dialog>

            <ConfirmCloseDialog
                open={showConfirmDialog}
                onSaveAndClose={handleSaveAndClose}
                onCloseWithoutSaving={handleCloseWithoutSaving}
                onCancel={handleCancelClose}
            />
        </>
    );
}
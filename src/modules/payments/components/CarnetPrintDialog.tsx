import {
    Box,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Slider,
    Stack,
    Typography,
    CircularProgress,
    Switch,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { ImagePlus, Printer, Trash2, X, ZoomIn, ZoomOut } from "lucide-react";
import { getCroppedImageDataUrl } from "../utils/cropImage";

const COVER_LOGO_ASPECT = 16 / 9;

type CarnetPrintDialogProps = {
    open: boolean;
    onClose: () => void;
    onConfirm: (logoSrc: string | null, showCover: boolean) => void;
};

export default function CarnetPrintDialog({
    open,
    onClose,
    onConfirm,
}: CarnetPrintDialogProps) {
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [includeCover, setIncludeCover] = useState(true);

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (!open) {
            setCrop({ x: 0, y: 0 });
            setZoom(1);
            setCroppedAreaPixels(null);
        }
    }, [open]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            setImageSrc(typeof reader.result === "string" ? reader.result : null);
            setCrop({ x: 0, y: 0 });
            setZoom(1);
        };
        reader.readAsDataURL(file);
        event.target.value = "";
    };

    const handleRemoveLogo = () => {
        setImageSrc(null);
        setCroppedAreaPixels(null);
        setCrop({ x: 0, y: 0 });
        setZoom(1);
    };

    const handlePrintWithoutLogo = () => onConfirm(null, includeCover);
    const handlePrintWithLogo = async () => {
        if (!imageSrc || !croppedAreaPixels) return;
        try {
            setSubmitting(true);
            const croppedLogo = await getCroppedImageDataUrl(imageSrc, croppedAreaPixels);
            onConfirm(croppedLogo, includeCover);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={() => !submitting && onClose()}
            fullWidth
            maxWidth="sm"
            PaperProps={{ sx: { borderRadius: 2 } }}
        >
            <DialogTitle
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    py: 2,
                }}
            >
                <Box>
                    <Typography variant="h6" fontWeight={600} lineHeight={1.2}>
                        Imprimir Carnê
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Personalize a capa com a logo da ótica ou imprima diretamente
                    </Typography>
                </Box>

                <IconButton size="small" onClick={onClose} disabled={submitting}>
                    <X size={18} />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <Box
                    sx={{
                        p: 1.5,
                        mb: 2,
                        borderRadius: 1.5,
                        bgcolor: "action.hover",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Box>
                        <Typography variant="body2" fontWeight={600}>
                            Incluir capa do carnê
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                            Exibe um resumo do plano de pagamento antes da 1ª parcela
                        </Typography>
                    </Box>
                    <Switch
                        checked={includeCover}
                        onChange={(e) => setIncludeCover(e.target.checked)}
                        disabled={submitting}
                    />
                </Box>

                <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handleFileChange}
                />

                {!imageSrc ? (
                    <Box
                        onClick={() => fileInputRef.current?.click()}
                        sx={{
                            p: 4,
                            borderRadius: 2,
                            border: "1px dashed",
                            borderColor: "divider",
                            bgcolor: "action.hover",
                            textAlign: "center",
                            cursor: "pointer",
                            transition: "border-color 0.2s, background-color 0.2s",
                            "&:hover": {
                                borderColor: "primary.main",
                                bgcolor: "primary.50",
                            },
                        }}
                    >
                        <Box
                            sx={{
                                width: 44,
                                height: 44,
                                borderRadius: "50%",
                                bgcolor: "background.paper",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "primary.main",
                                mb: 1.5,
                                boxShadow: 1,
                            }}
                        >
                            <ImagePlus size={20} />
                        </Box>

                        <Typography variant="body2" fontWeight={600}>
                            Clique para selecionar a logo da ótica
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.5 }}>
                            Opcional • Proporção recomendada 16:9 (PNG, JPG ou WebP)
                        </Typography>
                    </Box>
                ) : (
                    <Stack spacing={2}>
                        {/* Barra superior de controle da logo */}
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography
                                variant="caption"
                                fontWeight={600}
                                color="text.secondary"
                                sx={{ textTransform: "uppercase", letterSpacing: 0.5 }}
                            >
                                Enquadramento da capa
                            </Typography>

                            <Stack direction="row" spacing={1}>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    onClick={() => fileInputRef.current?.click()}
                                    disabled={submitting}
                                >
                                    Trocar logo
                                </Button>
                                <Button
                                    size="small"
                                    variant="text"
                                    color="error"
                                    startIcon={<Trash2 size={14} />}
                                    onClick={handleRemoveLogo}
                                    disabled={submitting}
                                >
                                    Remover
                                </Button>
                            </Stack>
                        </Stack>

                        {/* Área de recorte */}
                        <Box
                            sx={{
                                position: "relative",
                                width: "100%",
                                height: 280,
                                borderRadius: 1.5,
                                overflow: "hidden",
                                bgcolor: "grey.900",
                            }}
                        >
                            <Cropper
                                image={imageSrc}
                                crop={crop}
                                zoom={zoom}
                                aspect={COVER_LOGO_ASPECT}
                                showGrid={false}
                                onCropChange={setCrop}
                                onZoomChange={setZoom}
                                onCropComplete={(_, croppedPixels) =>
                                    setCroppedAreaPixels(croppedPixels)
                                }
                            />
                        </Box>

                        {/* Controle de Zoom */}
                        <Stack direction="row" spacing={1.5} alignItems="center" px={0.5}>
                            <ZoomOut size={16} style={{ opacity: 0.6 }} />
                            <Slider
                                size="small"
                                value={zoom}
                                min={1}
                                max={3}
                                step={0.1}
                                aria-label="Zoom da logo"
                                onChange={(_, value) => setZoom(value as number)}
                            />
                            <ZoomIn size={16} style={{ opacity: 0.6 }} />
                        </Stack>
                    </Stack>
                )}
            </DialogContent>

            <DialogActions sx={{ px: 3, py: 2, justifyContent: "space-between" }}>
                <Button onClick={onClose} disabled={submitting} color="inherit">
                    Cancelar
                </Button>

                <Stack direction="row" spacing={1}>
                    <Button
                        onClick={handlePrintWithoutLogo}
                        variant={imageSrc ? "outlined" : "contained"}
                        disabled={submitting}
                        startIcon={<Printer size={16} />}
                    >
                        Imprimir sem logo
                    </Button>

                    {imageSrc && (
                        <Button
                            onClick={handlePrintWithLogo}
                            variant="contained"
                            disabled={!croppedAreaPixels || submitting}
                            startIcon={
                                submitting ? (
                                    <CircularProgress size={16} color="inherit" />
                                ) : (
                                    <Printer size={16} />
                                )
                            }
                        >
                            {submitting ? "Preparando..." : "Usar logo e imprimir"}
                        </Button>
                    )}
                </Stack>
            </DialogActions>
        </Dialog>
    );
}
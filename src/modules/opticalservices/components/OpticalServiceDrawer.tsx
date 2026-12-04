import {
    Box,
    Typography,
    Button,
    TextField,
    CircularProgress,
    Stack,
} from "@mui/material";
import { useEffect, useRef } from "react";
import { useForm, FormProvider, Controller } from "react-hook-form";
import { useNotification } from "@/context/NotificationContext";
import EntityDrawer, { type DrawerMode } from "@/components/EntityDrawer";
import type { AxiosError } from "axios";
import type { ApiResponse } from "@/utils/apiResponse";
import {
    useCreateOpticalService,
    useUpdateOpticalService,
} from "../hooks/useOpticalService";
import type {
    OpticalService,
    CreateOpticalServicePayload,
    UpdateOpticalServicePayload,
} from "../types/opticalServiceTypes";
import CurrencyInput from "@/components/imask/CurrencyInput";

// ==========================
// 🔹 Tipagens e Props
// ==========================
interface OpticalServiceDrawerProps {
    open: boolean;
    mode: DrawerMode;
    service?: OpticalService | null;
    onClose: () => void;
    onEdit: () => void;
    onDelete: (service: OpticalService) => void;
    onCreated: (service: OpticalService) => void;
    onUpdated: (service: OpticalService) => void;
    onCreateNew: () => void;
}

// ==========================
// 🔹 Componente principal
// ==========================
export default function OpticalServiceDrawer({
    open,
    mode,
    service,
    onClose,
    onEdit,
    onDelete,
    onCreated,
    onUpdated,
    onCreateNew,
}: OpticalServiceDrawerProps) {
    const methods = useForm<{
        name: string;
        description: string;
        price: number;
        isActive: boolean;
    }>({
        defaultValues: { name: "", description: "", price: 0, isActive: true },
    });

    const inputRef = useRef<HTMLInputElement | null>(null);
    const { addNotification } = useNotification();

    const isCreate = mode === "create";
    const isEdit = mode === "edit";
    const isView = mode === "view";

    const { mutateAsync: createService, isPending: creating } =
        useCreateOpticalService();
    const { mutateAsync: updateService, isPending: updating } =
        useUpdateOpticalService();

    // Foca no input sempre que abre em modo create/edit
    useEffect(() => {
        if ((isCreate || isEdit) && open) {
            inputRef.current?.focus();
        }
    }, [isCreate, isEdit, open]);

    // Reseta o form sempre que abrir ou trocar modo
    useEffect(() => {
        if (!open) {
            methods.reset({ name: "", description: "", price: 0, isActive: true });
            return;
        }

        if ((isEdit || isView) && service) {
            methods.reset({
                name: service.name,
                description: service.description,
                price: service.price,
                isActive: service.isActive,
            });
        } else {
            methods.reset({ name: "", description: "", price: 0, isActive: true });
        }
    }, [open, isCreate, isEdit, isView, service, methods]);

    const handleSubmit = methods.handleSubmit(async (values) => {
        try {
            if (isCreate) {
                const res = await createService(
                    values as CreateOpticalServicePayload
                );
                if (res?.data) onCreated(res.data);
            } else if (isEdit && service) {
                const res = await updateService({
                    id: service.id,
                    data: values as UpdateOpticalServicePayload,
                });
                if (res?.data) onUpdated(res.data);
            }
        } catch (error) {
            const axiosErr = error as AxiosError<ApiResponse<null>>;
            const message =
                axiosErr.response?.data?.message ?? "Erro ao salvar serviço ótico.";
            addNotification(message, "error");
        }
    });

    const drawerTitle = isCreate
        ? "Adicionar serviço ótico"
        : isEdit
            ? "Editar serviço ótico"
            : "Detalhes do serviço ótico";

    return (
        <EntityDrawer
            open={open}
            title={drawerTitle}
            mode={mode}
            onClose={onClose}
            onEdit={onEdit}
            onDelete={service ? () => onDelete(service) : undefined}
            createNewLabel="Adicionar novo serviço"
            onCreateNew={() => {
                methods.reset({
                    name: "",
                    description: "",
                    price: 0,
                    isActive: true,
                });
                onCreateNew();
            }}
        >
            {/* 🔸 MODO VIEW */}
            {isView && service && (
                <Stack spacing={2.5}>
                    {/* Identificação Principal */}
                    <Box>
                        <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
                            {service.name}
                        </Typography>
                        {service.description && (
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mt: 0.75, whiteSpace: "pre-line" }}
                            >
                                {service.description}
                            </Typography>
                        )}
                    </Box>

                    {/* Valor */}
                    <Box>
                        <SectionTitle>Valor</SectionTitle>
                        <Box
                            sx={{
                                p: 1.5,
                                borderRadius: 1.5,
                                bgcolor: "primary.50",
                                border: "1px solid",
                                borderColor: "primary.200",
                            }}
                        >
                            <Typography variant="caption" color="text.secondary" display="block">
                                Preço do serviço
                            </Typography>
                            <Typography variant="subtitle1" fontWeight={600} color="primary.main">
                                {formatCurrency(service.price)}
                            </Typography>
                        </Box>
                    </Box>
                </Stack>
            )}

            {/* 🔸 MODO CREATE / EDIT */}
            {(isCreate || isEdit) && (
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2.5}>
                            <Box>
                                <Typography variant="body2" fontWeight={500} mb={0.75}>
                                    Nome do serviço
                                </Typography>
                                <TextField
                                    fullWidth
                                    inputRef={inputRef}
                                    size="small"
                                    {...methods.register("name", { required: true })}
                                    placeholder="Ex: Ajuste de Armação"
                                />
                            </Box>

                            <Box>
                                <Typography variant="body2" fontWeight={500} mb={0.75}>
                                    Descrição
                                </Typography>
                                <TextField
                                    fullWidth
                                    multiline
                                    minRows={2}
                                    size="small"
                                    {...methods.register("description", { required: true })}
                                    placeholder="Descreva o serviço..."
                                />
                            </Box>

                            <Box>
                                <Typography variant="body2" fontWeight={500} mb={0.75}>
                                    Preço (R$)
                                </Typography>
                                <Controller
                                    name="price"
                                    control={methods.control}
                                    rules={{ required: true }}
                                    render={({ field }) => (
                                        <CurrencyInput
                                            {...field}
                                            label=""
                                            fullWidth
                                            size="small"
                                        />
                                    )}
                                />
                            </Box>

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                disabled={creating || updating}
                                startIcon={
                                    creating || updating ? (
                                        <CircularProgress size={18} color="inherit" />
                                    ) : undefined
                                }
                            >
                                {isCreate
                                    ? creating
                                        ? "Criando..."
                                        : "Criar serviço"
                                    : updating
                                        ? "Salvando..."
                                        : "Salvar alterações"}
                            </Button>
                        </Stack>
                    </form>
                </FormProvider>
            )}
        </EntityDrawer>
    );
}

// ==========================
// 🔹 Auxiliares
// ==========================
function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <Typography
            variant="caption"
            fontWeight={600}
            color="text.secondary"
            sx={{
                textTransform: "uppercase",
                letterSpacing: 0.5,
                display: "block",
                mb: 1,
            }}
        >
            {children}
        </Typography>
    );
}

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}
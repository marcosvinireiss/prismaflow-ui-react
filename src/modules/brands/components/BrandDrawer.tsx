import {
    Box,
    Typography,
    Button,
    TextField,
    CircularProgress,
    Stack,
} from "@mui/material";
import { useEffect, useRef } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { useNotification } from "@/context/NotificationContext";
import EntityDrawer, { type DrawerMode } from "@/components/EntityDrawer";
import type { AxiosError } from "axios";
import type { ApiResponse } from "@/utils/apiResponse";
import { useCreateBrand, useUpdateBrand } from "../hooks/useBrand";
import type { Brand, CreateBrandPayload, UpdateBrandPayload } from "../types/brandTypes";

interface BrandDrawerProps {
    open: boolean;
    mode: DrawerMode;
    brand?: Brand | null;
    onClose: () => void;
    onEdit: () => void;
    onDelete: (brand: Brand) => void;
    onCreated: (brand: Brand) => void;
    onUpdated: (brand: Brand) => void;
    onCreateNew: () => void;
}

export default function BrandDrawer({
    open,
    mode,
    brand,
    onClose,
    onEdit,
    onDelete,
    onCreated,
    onUpdated,
    onCreateNew,
}: BrandDrawerProps) {
    const methods = useForm<{ name: string }>({
        defaultValues: { name: "" },
    });
    const inputRef = useRef<HTMLInputElement | null>(null);
    const { addNotification } = useNotification();

    const isCreate = mode === "create";
    const isEdit = mode === "edit";
    const isView = mode === "view";

    const { mutateAsync: createBrand, isPending: creating } = useCreateBrand();
    const { mutateAsync: updateBrand, isPending: updating } = useUpdateBrand();

    useEffect(() => {
        if ((isCreate || isEdit) && open) {
            inputRef.current?.focus();
        }
    }, [isCreate, isEdit, open]);

    useEffect(() => {
        if (!open) {
            methods.reset({ name: "" });
            return;
        }

        if ((isEdit || isView) && brand) {
            methods.reset({ name: brand.name });
        } else {
            methods.reset({ name: "" });
        }
    }, [open, isCreate, isEdit, isView, brand, methods]);

    const handleSubmit = methods.handleSubmit(async (values) => {
        try {
            if (isCreate) {
                const res = await createBrand(values as CreateBrandPayload);
                if (res?.data) onCreated(res.data);
            } else if (isEdit && brand) {
                const res = await updateBrand({
                    id: brand.id,
                    data: values as UpdateBrandPayload,
                });
                if (res?.data) onUpdated(res.data);
            }
        } catch (error) {
            const axiosErr = error as AxiosError<ApiResponse<null>>;
            const message =
                axiosErr.response?.data?.message ?? "Erro ao salvar marca.";
            addNotification(message, "error");
        }
    });

    const drawerTitle = isCreate
        ? "Adicionar marca"
        : isEdit
            ? "Editar marca"
            : "Detalhes da marca";

    return (
        <EntityDrawer
            open={open}
            title={drawerTitle}
            mode={mode}
            onClose={onClose}
            onEdit={onEdit}
            onDelete={brand ? () => onDelete(brand) : undefined}
            createNewLabel="Adicionar nova marca"
            onCreateNew={() => {
                methods.reset({ name: "" });
                onCreateNew();
            }}
        >
            {/* MODO VIEW */}
            {isView && brand && (
                <Box>
                    <Typography
                        variant="caption"
                        fontWeight={600}
                        color="text.secondary"
                        sx={{
                            textTransform: "uppercase",
                            letterSpacing: 0.5,
                            display: "block",
                            mb: 0.5,
                        }}
                    >
                        Nome
                    </Typography>
                    <Typography variant="h6" fontWeight={600} lineHeight={1.3}>
                        {brand.name}
                    </Typography>
                </Box>
            )}

            {/* MODO CREATE / EDIT */}
            {(isCreate || isEdit) && (
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit}>
                        <Stack spacing={2.5}>
                            <Box>
                                <Typography variant="body2" fontWeight={500} mb={0.75}>
                                    Nome da marca
                                </Typography>
                                <TextField
                                    fullWidth
                                    inputRef={inputRef}
                                    size="small"
                                    {...methods.register("name", { required: true })}
                                    placeholder="Ex: Ray-Ban"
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
                                        : "Criar marca"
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
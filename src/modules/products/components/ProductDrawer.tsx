import {
    Box,
    Typography,
    Button,
    Divider,
    TextField,
    CircularProgress,
    Stack,
    Autocomplete,
} from "@mui/material";
import { useEffect } from "react";
import { Controller, FormProvider } from "react-hook-form";

import EntityDrawer, { type DrawerMode } from "@/components/EntityDrawer";
import { useProductDrawerController } from "../hooks/useProductDrawerController";
import ProductView from "./ProductView";
import ProductCreateBrandModal from "./ProductCreateBrandModal";
import { ProductCategoryLabels } from "../types/productTypes";

import type { Product } from "../types/productTypes";
import type { Brand } from "@/modules/brands/types/brandTypes";
import CurrencyInput from "@/components/imask/CurrencyInput";
import PercentInput from "@/components/imask/PercentInput";

// ==============================
// 🔹 Tipagens
// ==============================
interface ProductDrawerProps {
    open: boolean;
    mode: DrawerMode;
    product?: Product | null;
    onClose: () => void;
    onEdit: () => void;
    onDelete: (product: Product) => void;
    onCreated: (product: Product) => void;
    onUpdated: (product: Product) => void;
    onCreateNew: () => void;
}

// ==============================
// 🔹 Componente principal
// ==============================
export default function ProductDrawer({
    open,
    mode,
    product,
    onClose,
    onEdit,
    onDelete,
    onCreated,
    onUpdated,
    onCreateNew,
}: ProductDrawerProps) {
    const controller = useProductDrawerController({
        mode,
        product,
        onCreated,
        onUpdated,
        onEdit,
        onDelete,
        onCreateNew,
    });

    const {
        methods,
        handleSubmit,
        creating,
        updating,
        selectedBrand,
        openCreateBrandModal,
        brandSearch,
        setBrandSearch,
        brandOptions,
        handleBrandChange,
        handleOpenCreateBrandModal,
        handleCloseCreateBrandModal,
        handleBrandCreated,
    } = controller;

    const isCreate = mode === "create";
    const isEdit = mode === "edit";
    const isView = mode === "view";

    // Foco no primeiro input ao abrir em modo create/edit
    useEffect(() => {
        if (open && (isCreate || isEdit)) {
            const firstInput = document.querySelector<HTMLInputElement>("input[name='name']");
            firstInput?.focus();
        }
    }, [open, isCreate, isEdit]);

    const drawerTitle = isCreate
        ? "Adicionar produto"
        : isEdit
            ? "Editar produto"
            : "Detalhes do produto";

    return (
        <>
            <EntityDrawer
                open={open}
                title={drawerTitle}
                mode={mode}
                onClose={onClose}
                onEdit={onEdit}
                onDelete={product ? () => onDelete(product) : undefined}
                createNewLabel="Adicionar novo produto"
                onCreateNew={onCreateNew}
            >
                {/* 🔸 MODO VIEW */}
                {isView && product && <ProductView product={product} />}

                {/* 🔸 MODO CREATE / EDIT */}
                {(isCreate || isEdit) && (
                    <FormProvider {...methods}>
                        <form onSubmit={handleSubmit}>
                            <Stack spacing={2.5}>
                                {/* Identificação */}
                                <Box>
                                    <SectionTitle>Identificação</SectionTitle>

                                    <Stack spacing={2}>
                                        <Controller
                                            name="name"
                                            control={methods.control}
                                            rules={{ required: "Informe o nome do produto" }}
                                            render={({ field, fieldState }) => (
                                                <TextField
                                                    {...field}
                                                    label="Nome"
                                                    fullWidth
                                                    size="small"
                                                    error={!!fieldState.error}
                                                    helperText={fieldState.error?.message}
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="description"
                                            control={methods.control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    label="Descrição"
                                                    fullWidth
                                                    size="small"
                                                    multiline
                                                    minRows={2}
                                                />
                                            )}
                                        />
                                    </Stack>
                                </Box>

                                <Divider />

                                {/* Preço e Cálculo */}
                                <Box>
                                    <SectionTitle>Preço e Cálculo</SectionTitle>

                                    <Stack spacing={2}>
                                        <Controller
                                            name="costPrice"
                                            control={methods.control}
                                            render={({ field }) => (
                                                <CurrencyInput {...field} label="Preço de custo" fullWidth size="small" />
                                            )}
                                        />

                                        <Controller
                                            name="markupPercent"
                                            control={methods.control}
                                            render={({ field }) => (
                                                <PercentInput {...field} label="Acréscimo (%)" fullWidth size="small" />
                                            )}
                                        />

                                        <Controller
                                            name="salePrice"
                                            control={methods.control}
                                            render={({ field }) => (
                                                <CurrencyInput {...field} label="Preço de venda" fullWidth size="small" />
                                            )}
                                        />
                                    </Stack>
                                </Box>

                                <Divider />

                                {/* Estoque */}
                                <Box>
                                    <SectionTitle>Estoque</SectionTitle>

                                    <Stack direction="row" spacing={2}>
                                        <Controller
                                            name="stockQuantity"
                                            control={methods.control}
                                            render={({ field }) => (
                                                <TextField
                                                    label="Quantidade em estoque"
                                                    fullWidth
                                                    size="small"
                                                    type="number"
                                                    value={typeof field.value === "number" ? field.value : 0}
                                                    onChange={(e) =>
                                                        field.onChange(e.target.value === "" ? 0 : Number(e.target.value))
                                                    }
                                                    inputProps={{ min: 0 }}
                                                />
                                            )}
                                        />

                                        <Controller
                                            name="minimumStock"
                                            control={methods.control}
                                            render={({ field }) => (
                                                <TextField
                                                    label="Estoque mínimo"
                                                    fullWidth
                                                    size="small"
                                                    type="number"
                                                    value={typeof field.value === "number" ? field.value : 0}
                                                    onChange={(e) =>
                                                        field.onChange(e.target.value === "" ? 0 : Number(e.target.value))
                                                    }
                                                    inputProps={{ min: 0 }}
                                                />
                                            )}
                                        />
                                    </Stack>
                                </Box>

                                <Divider />

                                {/* Categoria e Marca */}
                                <Box>
                                    <SectionTitle>Categoria e Marca</SectionTitle>

                                    <Stack spacing={2}>
                                        <Controller
                                            name="category"
                                            control={methods.control}
                                            render={({ field }) => (
                                                <TextField
                                                    {...field}
                                                    select
                                                    label="Categoria"
                                                    fullWidth
                                                    size="small"
                                                    SelectProps={{ native: true }}
                                                >
                                                    {Object.entries(ProductCategoryLabels).map(([key, label]) => (
                                                        <option key={key} value={key}>
                                                            {label}
                                                        </option>
                                                    ))}
                                                </TextField>
                                            )}
                                        />

                                        <Autocomplete
                                            size="small"
                                            options={brandOptions}
                                            getOptionLabel={(option: Brand) => option.name}
                                            value={selectedBrand}
                                            onChange={(_, newValue) => handleBrandChange(newValue)}
                                            inputValue={brandSearch}
                                            onInputChange={(_, value) => setBrandSearch(value)}
                                            filterOptions={(x) => x}
                                            isOptionEqualToValue={(option, value) => option.id === value.id}
                                            renderInput={(params) => (
                                                <TextField {...params} label="Marca" fullWidth size="small" />
                                            )}
                                            noOptionsText={
                                                <Button
                                                    variant="text"
                                                    color="primary"
                                                    onClick={handleOpenCreateBrandModal}
                                                >
                                                    Criar nova marca
                                                </Button>
                                            }
                                        />

                                        <Button
                                            variant="outlined"
                                            size="small"
                                            onClick={handleOpenCreateBrandModal}
                                        >
                                            + Nova marca
                                        </Button>
                                    </Stack>
                                </Box>

                                {/* Ações */}
                                <Box pt={1}>
                                    <Button
                                        type="submit"
                                        variant="contained"
                                        fullWidth
                                        startIcon={
                                            creating || updating ? (
                                                <CircularProgress size={18} color="inherit" />
                                            ) : undefined
                                        }
                                        disabled={creating || updating}
                                    >
                                        {isCreate
                                            ? creating
                                                ? "Criando..."
                                                : "Criar produto"
                                            : updating
                                                ? "Salvando..."
                                                : "Salvar alterações"}
                                    </Button>
                                </Box>
                            </Stack>
                        </form>
                    </FormProvider>
                )}
            </EntityDrawer>

            {/* Modal de criação de marca */}
            <ProductCreateBrandModal
                open={openCreateBrandModal}
                onClose={handleCloseCreateBrandModal}
                onCreated={handleBrandCreated}
            />
        </>
    );
}

// ==============================
// 🔹 Subcomponente auxiliar
// ==============================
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
                mb: 1.5,
            }}
        >
            {children}
        </Typography>
    );
}
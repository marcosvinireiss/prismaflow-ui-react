import { useState, useEffect, forwardRef } from "react";
import { useFormContext } from "react-hook-form";
import type { Product, ProductCategory } from "@/modules/products/types/productTypes";
import { ProductCategoryLabels } from "@/modules/products/types/productTypes";
import {
    Autocomplete,
    TextField,
    Button,
    Stack,
    Box,
    MenuItem,
    FormControl,
    InputLabel,
    Select,
    CircularProgress,
    Grid,
    keyframes,
} from "@mui/material";
import { Plus } from "lucide-react";
import { useSaleFormContext } from "@/modules/sales/context/useSaleFormContext";
import { useGetProducts } from "@/modules/products/hooks/useProduct";
import type { SalePayload } from "@/modules/sales/types/salesTypes";
import { useGetBrands } from "@/modules/brands/hooks/useBrand";

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  20%, 60% { transform: translateX(-4px); }
  40%, 80% { transform: translateX(4px); }
`;

interface ProductSelectorProps {
    disabled?: boolean;
}

const ProductSelector = forwardRef<HTMLDivElement, ProductSelectorProps>(
    ({ disabled = false }, ref) => {
        const { handleAddProduct } = useSaleFormContext();
        const { watch } = useFormContext<SalePayload>();

        const productItems = watch("productItems") ?? [];
        const addedProductIds = new Set(
            productItems.map((item) => item.productId ?? item.product?.id)
        );

        const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
        const [quantity, setQuantity] = useState<string>("1");
        const [quantityError, setQuantityError] = useState(false);
        const [searchValue, setSearchValue] = useState("");
        const [debouncedSearch, setDebouncedSearch] = useState("");
        const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "ALL">("ALL");

        const [selectedBrand, setSelectedBrand] = useState<{ id: number; name: string } | null>(null);
        const [brandSearch, setBrandSearch] = useState("");
        const [debouncedBrandSearch, setDebouncedBrandSearch] = useState("");

        useEffect(() => {
            const t = setTimeout(() => setDebouncedSearch(searchValue), 400);
            return () => clearTimeout(t);
        }, [searchValue]);

        useEffect(() => {
            const t = setTimeout(() => setDebouncedBrandSearch(brandSearch), 400);
            return () => clearTimeout(t);
        }, [brandSearch]);

        const { data: brandsResponse, isFetching: isBrandLoading } = useGetBrands({
            page: 1,
            limit: 500,
            search: debouncedBrandSearch,
        });
        const brands = brandsResponse?.data?.content || [];

        const { data: productsResponse, isFetching: isLoading } = useGetProducts({
            page: 1,
            limit: 500,
            search: debouncedSearch,
            category: selectedCategory !== "ALL" ? selectedCategory : undefined,
            brandId: selectedBrand?.id ?? undefined,
        });

        const products = isLoading
            ? []
            : (productsResponse?.data?.content || []).filter((p) => !addedProductIds.has(p.id));

        const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const value = e.target.value;
            if (value === "" || /^[0-9]*$/.test(value)) {
                setQuantity(value);
                setQuantityError(false);
            }
        };

        const handleAdd = async () => {
            const parsedQty = Number(quantity);
            if (!selectedProduct) return;
            if (!quantity || parsedQty <= 0) {
                setQuantityError(true);
                return;
            }
            await handleAddProduct({ ...selectedProduct, quantity: parsedQty });
            setSelectedProduct(null);
            setQuantity("1");
            setSearchValue("");
        };

        const handleKeyDown = (event: React.KeyboardEvent) => {
            if (event.key === "Enter" && selectedProduct) {
                event.preventDefault();
                handleAdd();
            }
        };

        const productNoOptionsText = isLoading
            ? "Buscando..."
            : debouncedSearch.trim().length === 0
                ? "Digite para buscar produtos."
                : "Nenhum produto encontrado.";

        return (
            <Box
                sx={{
                    p: 2,
                    borderRadius: 1.5,
                    bgcolor: "action.hover",
                }}
            >
                <Stack spacing={1.5}>
                    {/* Linha 1: Filtros rápidos */}
                    <Grid container spacing={1.5}>
                        <Grid size={{ xs: 12, sm: 6 }}>
                            <FormControl fullWidth size="small" sx={{ bgcolor: "background.paper" }}>
                                <InputLabel>Filtrar por categoria</InputLabel>
                                <Select
                                    value={selectedCategory}
                                    label="Filtrar por categoria"
                                    onChange={(e) =>
                                        setSelectedCategory(e.target.value as ProductCategory | "ALL")
                                    }
                                >
                                    <MenuItem value="ALL">Todas as categorias</MenuItem>
                                    {Object.entries(ProductCategoryLabels).map(([key, label]) => (
                                        <MenuItem key={key} value={key}>
                                            {label}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        <Grid size={{ xs: 12, sm: 6 }}>
                            <Autocomplete
                                size="small"
                                options={brands}
                                getOptionLabel={(b) => b.name}
                                loading={isBrandLoading}
                                loadingText="Buscando marcas..."
                                noOptionsText={
                                    debouncedBrandSearch.trim() === ""
                                        ? "Digite para buscar."
                                        : "Nenhuma marca encontrada."
                                }
                                filterOptions={(x) => x}
                                value={selectedBrand}
                                inputValue={brandSearch}
                                onInputChange={(_, value) => setBrandSearch(value)}
                                onChange={(_, newValue) => setSelectedBrand(newValue)}
                                disabled={disabled}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Filtrar por marca"
                                        placeholder="Todas as marcas..."
                                        size="small"
                                        sx={{ bgcolor: "background.paper" }}
                                        InputProps={{
                                            ...params.InputProps,
                                            endAdornment: (
                                                <>
                                                    {isBrandLoading ? (
                                                        <CircularProgress color="inherit" size={16} />
                                                    ) : null}
                                                    {params.InputProps.endAdornment}
                                                </>
                                            ),
                                        }}
                                    />
                                )}
                            />
                        </Grid>
                    </Grid>

                    {/* Linha 2: Seleção + Quantidade + Adicionar */}
                    <Grid container spacing={1.5} alignItems="center">
                        <Grid size={{ xs: 12, sm: 7 }}>
                            <Autocomplete
                                size="small"
                                options={products}
                                getOptionLabel={(p) =>
                                    `${p.name || "Sem nome"} (${ProductCategoryLabels[p.category]})`
                                }
                                loading={isLoading}
                                loadingText="Buscando produtos..."
                                noOptionsText={productNoOptionsText}
                                filterOptions={(x) => x}
                                value={selectedProduct}
                                inputValue={searchValue}
                                onInputChange={(_, value) => setSearchValue(value)}
                                onChange={(_, newValue) => setSelectedProduct(newValue)}
                                onKeyDown={handleKeyDown}
                                disabled={disabled}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        ref={ref}
                                        label="Buscar produto"
                                        placeholder="Nome ou descrição..."
                                        fullWidth
                                        size="small"
                                        sx={{ bgcolor: "background.paper" }}
                                        InputProps={{
                                            ...params.InputProps,
                                            endAdornment: (
                                                <>
                                                    {isLoading ? (
                                                        <CircularProgress color="inherit" size={16} />
                                                    ) : null}
                                                    {params.InputProps.endAdornment}
                                                </>
                                            ),
                                        }}
                                    />
                                )}
                            />
                        </Grid>

                        <Grid size={{ xs: 5, sm: 2 }}>
                            <TextField
                                label="Qtd."
                                type="text"
                                size="small"
                                fullWidth
                                value={quantity}
                                onChange={handleQuantityChange}
                                error={quantityError}
                                sx={{
                                    bgcolor: "background.paper",
                                    animation: quantityError ? `${shake} 0.3s ease` : "none",
                                }}
                                inputProps={{
                                    inputMode: "numeric",
                                    pattern: "[0-9]*",
                                    style: { textAlign: "center" },
                                }}
                            />
                        </Grid>

                        <Grid size={{ xs: 7, sm: 3 }}>
                            <Button
                                variant="contained"
                                fullWidth
                                onClick={handleAdd}
                                disabled={!selectedProduct || disabled}
                                startIcon={<Plus size={16} />}
                            >
                                Adicionar
                            </Button>
                        </Grid>
                    </Grid>
                </Stack>
            </Box>
        );
    }
);

ProductSelector.displayName = "ProductSelector";
export default ProductSelector;
import { useRef, useEffect } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { Box, Typography, TextField, Divider, Stack } from "@mui/material";
import type { SalePayload } from "@/modules/sales/types/salesTypes";
import ProductSelector from "./ProductSelector";
import SaleProductTable from "./SaleProductTable";
import SaleServiceSelector from "./SaleServiceSelector";
import SaleServiceTable from "./SaleServiceTable";

interface ProductsStepProps {
    isLoading: boolean;
}

export default function ProductsStep({ isLoading }: ProductsStepProps) {
    const { control } = useFormContext<SalePayload>();
    const productInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            if (!productInputRef.current) return;
            productInputRef.current.focus({ preventScroll: true });
            const rect = productInputRef.current.getBoundingClientRect();
            const inView =
                rect.top >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight);
            if (!inView) {
                productInputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
            }
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    return (
        <Stack spacing={3}>
            {/* 1. Produtos */}
            <Box id="product-selector-section">
                <SectionTitle>Produtos</SectionTitle>
                <Stack spacing={2}>
                    <ProductSelector ref={productInputRef} disabled={isLoading} />
                    <SaleProductTable />
                </Stack>
            </Box>

            <Divider />

            {/* 2. Serviços */}
            <Box>
                <SectionTitle>Serviços Óticos</SectionTitle>
                <Stack spacing={2}>
                    <SaleServiceSelector disabled={isLoading} />
                    <SaleServiceTable />
                </Stack>
            </Box>

            <Divider />

            {/* 3. Observações */}
            <Box>
                <SectionTitle>Observações da Venda</SectionTitle>
                <Controller
                    name="notes"
                    control={control}
                    render={({ field }) => (
                        <TextField
                            {...field}
                            multiline
                            minRows={2}
                            fullWidth
                            size="small"
                            placeholder="Adicione observações internas ou instruções sobre a venda..."
                        />
                    )}
                />
            </Box>
        </Stack>
    );
}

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
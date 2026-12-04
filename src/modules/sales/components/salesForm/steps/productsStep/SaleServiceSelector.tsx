import { useState, useEffect } from "react";
import {
    Autocomplete,
    TextField,
    Button,
    Typography,
    Box,
    CircularProgress,
    Grid,
} from "@mui/material";
import { Plus } from "lucide-react";
import type { OpticalService } from "@/modules/opticalservices/types/opticalServiceTypes";
import { useSaleFormContext } from "@/modules/sales/context/useSaleFormContext";
import { useGetOpticalServices } from "@/modules/opticalservices/hooks/useOpticalService";

interface ServiceSelectorProps {
    disabled?: boolean;
}

export default function SaleServiceSelector({ disabled = false }: ServiceSelectorProps) {
    const { handleAddService } = useSaleFormContext();
    const [selectedService, setSelectedService] = useState<OpticalService | null>(null);
    const [searchValue, setSearchValue] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    useEffect(() => {
        const t = setTimeout(() => setDebouncedSearch(searchValue), 400);
        return () => clearTimeout(t);
    }, [searchValue]);

    const { data: servicesResponse, isFetching: isLoading } = useGetOpticalServices({
        page: 1,
        limit: 50,
        search: debouncedSearch,
    });

    const services = servicesResponse?.data?.content || [];

    const handleAdd = () => {
        if (!selectedService) return;
        handleAddService(selectedService);
        setSelectedService(null);
        setSearchValue("");
    };

    const handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === "Enter" && selectedService) {
            event.preventDefault();
            handleAdd();
        }
    };

    return (
        <Box
            sx={{
                p: 2,
                borderRadius: 1.5,
                bgcolor: "action.hover",
            }}
        >
            <Grid container spacing={1.5} alignItems="center">
                <Grid size={{ xs: 12, sm: 9 }}>
                    <Autocomplete
                        size="small"
                        options={services}
                        getOptionLabel={(s) =>
                            `${s.name || "Serviço sem nome"} — ${formatCurrency(s.price ?? 0)}`
                        }
                        loading={isLoading}
                        loadingText="Buscando serviços..."
                        noOptionsText="Nenhum serviço encontrado"
                        value={selectedService}
                        inputValue={searchValue}
                        onInputChange={(_, value) => setSearchValue(value)}
                        onChange={(_, newValue) => setSelectedService(newValue)}
                        onKeyDown={handleKeyDown}
                        disabled={disabled}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Buscar serviço"
                                placeholder="Digite o nome do serviço..."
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
                        renderOption={(props, service) => (
                            <li {...props} key={service.id}>
                                <Box
                                    sx={{
                                        width: "100%",
                                        display: "flex",
                                        justifyContent: "space-between",
                                        alignItems: "center",
                                        gap: 2,
                                    }}
                                >
                                    <Box>
                                        <Typography variant="body2" fontWeight={500}>
                                            {service.name || "Serviço sem nome"}
                                        </Typography>
                                        {service.description && (
                                            <Typography variant="caption" color="text.secondary">
                                                {service.description}
                                            </Typography>
                                        )}
                                    </Box>
                                    <Typography
                                        variant="body2"
                                        fontWeight={600}
                                        color="primary.main"
                                        sx={{ flexShrink: 0 }}
                                    >
                                        {formatCurrency(service.price ?? 0)}
                                    </Typography>
                                </Box>
                            </li>
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 3 }}>
                    <Button
                        variant="contained"
                        fullWidth
                        onClick={handleAdd}
                        disabled={!selectedService || disabled}
                        startIcon={<Plus size={16} />}
                    >
                        Adicionar
                    </Button>
                </Grid>
            </Grid>
        </Box>
    );
}

function formatCurrency(value: number) {
    return value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });
}
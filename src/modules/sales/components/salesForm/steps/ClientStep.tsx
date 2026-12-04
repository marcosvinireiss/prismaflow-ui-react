import { useState, useMemo, useEffect, type SyntheticEvent } from "react";
import { Controller, useFormContext } from "react-hook-form";
import {
    Box,
    Typography,
    Autocomplete,
    TextField,
    Button,
    Stack,
    CircularProgress,
    IconButton,
    Tooltip,
    Dialog,
    DialogTitle,
    DialogContent,
    Grid,
} from "@mui/material";
import { Plus, XCircle, Eye } from "lucide-react";
import dayjs from "dayjs";

import PrescriptionModal from "@/modules/clients/components/prescriptionModal/PrescriptionModal";
import PrescriptionPreview from "@/modules/sales/components/salesForm/PrescriptionPreview";
import type { ClientSelectItem } from "@/modules/clients/types/clientTypes";
import type { Prescription } from "@/modules/clients/types/prescriptionTypes";
import { useGetClients } from "@/modules/clients/hooks/useClient";
import { useGetPrescriptionsByClientId } from "@/modules/clients/hooks/usePrescription";
import type { SalePayload } from "../../../types/salesTypes";
import { useSaleFormContext } from "@/modules/sales/context/useSaleFormContext";
import type { PrescriptionOption } from "@/modules/sales/context/SaleFormContext";

export default function ClientStep() {
    const {
        existingSale,
        selectedClient,
        setSelectedClient,
        selectedPrescription,
        setSelectedPrescription,
    } = useSaleFormContext();

    const {
        control,
        setValue,
        formState: { errors },
    } = useFormContext<SalePayload>();

    const [searchValue, setSearchValue] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [showPreview, setShowPreview] = useState(false);
    const [openPrescriptionModal, setOpenPrescriptionModal] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setDebouncedSearch(searchValue), 500);
        return () => clearTimeout(t);
    }, [searchValue]);

    const { data: clientData, isFetching: isLoadingClients } = useGetClients({
        page: 1,
        limit: 50,
        search: debouncedSearch,
    });
    const clientOptions = useMemo(() => clientData?.data?.content || [], [clientData]);

    const { data: prescriptionsData } = useGetPrescriptionsByClientId({
        clientId: selectedClient?.id ?? 0,
        page: 1,
        limit: 100,
    });

    const prescriptionOptions: PrescriptionOption[] =
        prescriptionsData?.data?.content?.map((p) => ({
            ...p,
            label: `${p.doctorName || "Médico não informado"} - ${dayjs(p.prescriptionDate).format("DD/MM/YYYY")}`,
        })) || [];

    useEffect(() => {
        if (!existingSale?.prescriptionId || !prescriptionsData?.data?.content) return;
        if (selectedPrescription) return;
        const found = prescriptionsData.data.content.find(
            (p) => p.id === existingSale.prescriptionId
        );
        if (found) {
            setSelectedPrescription({
                ...found,
                label: `${found.doctorName || "Médico não informado"} - ${dayjs(found.prescriptionDate).format("DD/MM/YYYY")}`,
            });
        }
    }, [existingSale?.prescriptionId, prescriptionsData, selectedPrescription, setSelectedPrescription]);

    const handleClientChange = (
        _: SyntheticEvent,
        newClient: ClientSelectItem | null,
        onChangeFormClientId: (val: number | null) => void
    ) => {
        setSelectedClient(newClient);
        setSelectedPrescription(null);
        setShowPreview(false);
        onChangeFormClientId(newClient?.id ?? null);
        setValue("prescriptionId", null);
    };

    const handlePrescriptionChange = (
        _: SyntheticEvent,
        newPrescription: PrescriptionOption | null
    ) => {
        setSelectedPrescription(newPrescription);
        setValue("prescriptionId", newPrescription?.id ?? null);
    };

    const handleClearPrescription = () => {
        setSelectedPrescription(null);
        setShowPreview(false);
        setValue("prescriptionId", null);
    };

    const clientNoOptionsText = isLoadingClients
        ? "Buscando..."
        : debouncedSearch.trim().length === 0
            ? "Digite para buscar clientes."
            : "Nenhum cliente encontrado.";

    return (
        <Box>
            {/* Cliente e Data na mesma linha */}
            <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 8 }}>
                    <Controller
                        name="clientId"
                        control={control}
                        rules={{ required: "O cliente é obrigatório" }}
                        render={({ field }) => (
                            <Autocomplete<ClientSelectItem>
                                fullWidth
                                size="small"
                                options={clientOptions}
                                loading={isLoadingClients}
                                loadingText="Buscando clientes..."
                                noOptionsText={clientNoOptionsText}
                                getOptionLabel={(option) => option.name || ""}
                                value={selectedClient}
                                onInputChange={(_, value) => setSearchValue(value)}
                                onChange={(e, val) => handleClientChange(e, val, field.onChange)}
                                isOptionEqualToValue={(option, value) => option.id === value.id}
                                filterOptions={(x) => x}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Cliente"
                                        placeholder="Buscar por nome ou CPF..."
                                        required
                                        error={!!errors.clientId}
                                        helperText={errors.clientId?.message as string}
                                        InputProps={{
                                            ...params.InputProps,
                                            endAdornment: (
                                                <>
                                                    {isLoadingClients ? (
                                                        <CircularProgress color="inherit" size={18} />
                                                    ) : null}
                                                    {params.InputProps.endAdornment}
                                                </>
                                            ),
                                        }}
                                    />
                                )}
                            />
                        )}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 4 }}>
                    <Controller
                        name="saleDate"
                        control={control}
                        rules={{ required: "Data da venda é obrigatória" }}
                        render={({ field, fieldState }) => (
                            <TextField
                                {...field}
                                type="date"
                                size="small"
                                label="Data da Venda"
                                fullWidth
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                                InputLabelProps={{ shrink: true }}
                            />
                        )}
                    />
                </Grid>
            </Grid>

            {/* Receita (aparece após selecionar cliente) */}
            {selectedClient && (
                <Box
                    sx={{
                        mt: 2.5,
                        p: 2,
                        borderRadius: 1.5,
                        bgcolor: "action.hover",
                    }}
                >
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        flexWrap="wrap"
                        gap={1}
                        mb={1.5}
                    >
                        <Typography variant="body2" fontWeight={600}>
                            Receita médica (opcional)
                        </Typography>

                        <Stack direction="row" spacing={1} alignItems="center">
                            {selectedPrescription && (
                                <>
                                    <Tooltip title="Visualizar receita">
                                        <IconButton size="small" onClick={() => setShowPreview(true)}>
                                            <Eye size={16} />
                                        </IconButton>
                                    </Tooltip>
                                    <Button
                                        size="small"
                                        color="error"
                                        variant="text"
                                        startIcon={<XCircle size={15} />}
                                        onClick={handleClearPrescription}
                                    >
                                        Remover
                                    </Button>
                                </>
                            )}
                            <Button
                                size="small"
                                variant="outlined"
                                startIcon={<Plus size={15} />}
                                onClick={() => setOpenPrescriptionModal(true)}
                            >
                                Nova receita
                            </Button>
                        </Stack>
                    </Stack>

                    <Autocomplete<PrescriptionOption>
                        fullWidth
                        size="small"
                        options={prescriptionOptions}
                        getOptionLabel={(option) => option.label}
                        value={selectedPrescription}
                        onChange={handlePrescriptionChange}
                        isOptionEqualToValue={(option, value) => option.id === value.id}
                        noOptionsText="Nenhuma receita encontrada para este cliente."
                        freeSolo={false}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                placeholder="Selecione uma receita cadastrada..."
                                size="small"
                                sx={{ bgcolor: "background.paper" }}
                                inputProps={{ ...params.inputProps, readOnly: true }}
                            />
                        )}
                    />
                </Box>
            )}

            {/* Modal de preview da receita */}
            {selectedPrescription && (
                <Dialog open={showPreview} onClose={() => setShowPreview(false)} maxWidth="sm" fullWidth>
                    <DialogTitle>
                        <Stack direction="row" justifyContent="space-between" alignItems="center">
                            <Typography variant="h6">Detalhes da Receita</Typography>
                            <IconButton size="small" onClick={() => setShowPreview(false)}>
                                <XCircle size={18} />
                            </IconButton>
                        </Stack>
                    </DialogTitle>
                    <DialogContent dividers>
                        <PrescriptionPreview prescription={selectedPrescription} />
                    </DialogContent>
                </Dialog>
            )}

            {/* Modal de nova receita */}
            <PrescriptionModal
                open={openPrescriptionModal}
                mode="create"
                clientId={selectedClient?.id || null}
                prescription={null}
                onClose={() => setOpenPrescriptionModal(false)}
                onCreated={(p: Prescription) => {
                    const newOption: PrescriptionOption = {
                        ...p,
                        label: `${p.doctorName || "Médico não informado"} - ${dayjs(p.prescriptionDate).format("DD/MM/YYYY")}`,
                    };
                    setSelectedPrescription(newOption);
                    setValue("prescriptionId", p.id);
                    setOpenPrescriptionModal(false);
                }}
                onUpdated={() => { }}
                onEdit={() => { }}
                onDelete={() => { }}
                onCreateNew={() => { }}
            />
        </Box>
    );
}
import {
    Box,
    Typography,
    Button,
    Divider,
    TextField,
    CircularProgress,
    Stack,
    Select,
    MenuItem,
    FormControl,
    InputLabel,
    FormControlLabel,
    Checkbox,
} from "@mui/material";
import { Eye } from "lucide-react";
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import EntityDrawer, { type DrawerMode } from "@/components/EntityDrawer";
import { useClientDrawerController } from "../../hooks/useClientDrawerController";
import ClientView from "./ClientView";
import type { Client } from "../../types/clientTypes";
import { GenderLabels } from "../../types/clientTypes";

// ==========================
// 🔹 Tipagens e Props
// ==========================
interface ClientDrawerProps {
    open: boolean;
    mode: DrawerMode;
    client?: Client | null;
    onClose: () => void;
    onEdit: () => void;
    onDelete: (client: Client) => void;
    onCreated: (client: Client) => void;
    onUpdated: (client: Client) => void;
    onCreateNew: () => void;
}

// ==========================
// 🔹 Componente principal
// ==========================
export default function ClientDrawer({
    open,
    mode,
    client,
    onClose,
    onEdit,
    onDelete,
    onCreated,
    onUpdated,
    onCreateNew,
}: ClientDrawerProps) {
    const navigate = useNavigate();

    const {
        methods,
        inputRef,
        onSubmit,
        isCreate,
        isEdit,
        isView,
        creating,
        updating,
    } = useClientDrawerController({
        mode,
        client,
        open,
        onCreated,
        onUpdated,
    });

    const drawerTitle = isCreate
        ? "Adicionar cliente"
        : isEdit
            ? "Editar cliente"
            : "Detalhes do cliente";

    return (
        <EntityDrawer
            open={open}
            title={drawerTitle}
            mode={mode}
            width={{ xs: "100%", sm: 600, md: 680 }}
            onClose={onClose}
            onEdit={onEdit}
            onDelete={client ? () => onDelete(client) : undefined}
            extraActions={
                client && (
                    <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Eye size={14} />}
                        onClick={() => navigate(`/clients/${client.id}/prescriptions`)}
                    >
                        Ver receitas
                    </Button>
                )
            }
            createNewLabel="Adicionar novo cliente"
            onCreateNew={() => {
                methods.reset();
                onCreateNew();
            }}
        >
            {/* 🔸 MODO VIEW */}
            {isView && client && <ClientView client={client} />}

            {/* 🔸 MODO CREATE / EDIT */}
            {(isCreate || isEdit) && (
                <FormProvider {...methods}>
                    <form onSubmit={onSubmit}>
                        <Stack spacing={2.5}>
                            {/* Seção: Dados pessoais */}
                            <Box>
                                <SectionTitle>Dados pessoais</SectionTitle>
                                <Stack spacing={2}>
                                    <TextField
                                        label="Nome completo"
                                        fullWidth
                                        inputRef={inputRef}
                                        size="small"
                                        {...methods.register("name", { required: true })}
                                    />
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <TextField
                                            label="Apelido"
                                            fullWidth
                                            size="small"
                                            {...methods.register("nickname")}
                                        />
                                        <TextField
                                            label="CPF"
                                            fullWidth
                                            size="small"
                                            {...methods.register("cpf")}
                                        />
                                        <TextField
                                            label="RG"
                                            fullWidth
                                            size="small"
                                            {...methods.register("rg")}
                                        />
                                    </Box>
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <TextField
                                            label="Data de nascimento"
                                            type="date"
                                            fullWidth
                                            size="small"
                                            InputLabelProps={{ shrink: true }}
                                            {...methods.register("bornDate")}
                                        />
                                        <FormControl fullWidth size="small">
                                            <InputLabel>Gênero</InputLabel>
                                            <Select
                                                label="Gênero"
                                                defaultValue="OTHER"
                                                {...methods.register("gender")}
                                            >
                                                {Object.entries(GenderLabels).map(([key, label]) => (
                                                    <MenuItem key={key} value={key}>
                                                        {label}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Box>
                                    <TextField
                                        label="Nome do pai"
                                        fullWidth
                                        size="small"
                                        {...methods.register("fatherName")}
                                    />
                                    <TextField
                                        label="Nome da mãe"
                                        fullWidth
                                        size="small"
                                        {...methods.register("motherName")}
                                    />
                                    <TextField
                                        label="Cônjuge"
                                        fullWidth
                                        size="small"
                                        {...methods.register("spouse")}
                                    />
                                </Stack>
                            </Box>

                            <Divider />

                            {/* Seção: Profissional */}
                            <Box>
                                <SectionTitle>Profissional</SectionTitle>
                                <Stack spacing={2}>
                                    <TextField
                                        label="Empresa"
                                        fullWidth
                                        size="small"
                                        {...methods.register("company")}
                                    />
                                    <TextField
                                        label="Ocupação"
                                        fullWidth
                                        size="small"
                                        {...methods.register("occupation")}
                                    />
                                </Stack>
                            </Box>

                            <Divider />

                            {/* Seção: Contato */}
                            <Box>
                                <SectionTitle>Contato</SectionTitle>
                                <Stack spacing={2}>
                                    <TextField
                                        label="E-mail"
                                        fullWidth
                                        size="small"
                                        {...methods.register("email")}
                                    />
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <TextField
                                            label="Telefone principal"
                                            fullWidth
                                            size="small"
                                            {...methods.register("phone01")}
                                        />
                                        <TextField
                                            label="Telefone alternativo"
                                            fullWidth
                                            size="small"
                                            {...methods.register("phone02")}
                                        />
                                        <TextField
                                            label="Telefone adicional"
                                            fullWidth
                                            size="small"
                                            {...methods.register("phone03")}
                                        />
                                    </Box>
                                </Stack>
                            </Box>

                            <Divider />

                            {/* Seção: Referências */}
                            <Box>
                                <SectionTitle>Referências</SectionTitle>
                                <Stack spacing={2}>
                                    <TextField
                                        label="Referência 1"
                                        fullWidth
                                        size="small"
                                        {...methods.register("reference01")}
                                    />
                                    <TextField
                                        label="Referência 2"
                                        fullWidth
                                        size="small"
                                        {...methods.register("reference02")}
                                    />
                                    <TextField
                                        label="Referência 3"
                                        fullWidth
                                        size="small"
                                        {...methods.register("reference03")}
                                    />
                                </Stack>
                            </Box>

                            <Divider />

                            {/* Seção: Endereço */}
                            <Box>
                                <SectionTitle>Endereço</SectionTitle>
                                <Stack spacing={2}>
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <TextField
                                            label="Rua"
                                            fullWidth
                                            size="small"
                                            {...methods.register("street")}
                                        />
                                        <TextField
                                            label="Número"
                                            fullWidth
                                            size="small"
                                            {...methods.register("number")}
                                        />
                                    </Box>
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <TextField
                                            label="Bairro"
                                            fullWidth
                                            size="small"
                                            {...methods.register("neighborhood")}
                                        />
                                        <TextField
                                            label="Complemento"
                                            fullWidth
                                            size="small"
                                            {...methods.register("complement")}
                                        />
                                    </Box>
                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <TextField
                                            label="Cidade"
                                            fullWidth
                                            size="small"
                                            {...methods.register("city")}
                                        />
                                        <TextField
                                            label="UF"
                                            fullWidth
                                            size="small"
                                            {...methods.register("uf")}
                                        />
                                        <TextField
                                            label="CEP"
                                            fullWidth
                                            size="small"
                                            {...methods.register("cep")}
                                        />
                                    </Box>
                                </Stack>
                            </Box>

                            <Divider />

                            {/* Seção: Outros */}
                            <Box>
                                <SectionTitle>Outros</SectionTitle>
                                <Stack spacing={1.5}>
                                    <FormControlLabel
                                        control={<Checkbox {...methods.register("isBlacklisted")} />}
                                        label="Cliente Negativado?"
                                    />
                                    <TextField
                                        label="Observações"
                                        fullWidth
                                        multiline
                                        minRows={3}
                                        size="small"
                                        {...methods.register("obs")}
                                    />
                                </Stack>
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
                                        : "Criar cliente"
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
// 🔹 Subcomponente auxiliar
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
                mb: 1.5,
            }}
        >
            {children}
        </Typography>
    );
}
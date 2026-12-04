import {
    Button,
    Divider,
    CircularProgress,
    Stack,
    Tooltip,
} from "@mui/material";
import { Pencil, CreditCard, CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { FormProvider } from "react-hook-form";

import EntityDrawer from "@/components/EntityDrawer";
import { usePaymentDrawerController } from "../hooks/usePaymentDrawerController";
import PaymentView from "./PaymentView";
import PaymentMethodsBuilder from "./PaymentMethodsBuilder";

import type { PaymentStatus } from "../types/paymentEnums";
import type { PaymentDetails, Payment } from "../types";

interface PaymentDrawerProps {
    open: boolean;
    mode: "edit" | "view";
    payment?: PaymentDetails | null;
    paymentId: number | null;
    onClose: () => void;
    onEdit: () => void;
    onBackToView: () => void;
    onUpdateStatus: (paymentId: number, status: PaymentStatus, reason?: string) => void;
    onPayInstallment: (installmentId: number, paidAmount: number, paidAt?: string) => Promise<void>;
    onUpdated: (payment: Payment) => void;
}

export default function PaymentDrawer({
    open,
    mode,
    payment,
    onClose,
    onEdit,
    onUpdateStatus,
    onPayInstallment,
    onUpdated,
    onBackToView,
}: PaymentDrawerProps) {
    const [currentPayment, setCurrentPayment] = useState<PaymentDetails | null>(
        payment ?? null
    );

    const handleUpdatedPayment = (updatedPayment: Payment) => {
        setCurrentPayment(updatedPayment as PaymentDetails);
        onUpdated(updatedPayment);
    };

    const controller = usePaymentDrawerController({
        mode,
        payment,
        onUpdated: handleUpdatedPayment,
        onEdit,
        onUpdateStatus,
        onPayInstallment,
        onBackToView,
    });

    const {
        methods,
        handleSubmit,
        configuring,
        handleStatusChange,
        handlePayInstallment,
    } = controller;

    const isEdit = mode === "edit";
    const isView = mode === "view";

    useEffect(() => {
        setCurrentPayment(payment ?? null);
    }, [payment]);

    const handleStatusChangeWithOptimisticUpdate = async (
        status: PaymentStatus,
        reason?: string
    ) => {
        if (!currentPayment) return;
        await handleStatusChange(status, reason);
        setCurrentPayment((prev) => (prev ? { ...prev, status } : prev));
    };

    // Edição bloqueada quando qualquer método já foi pago
    const isEditBlocked = Boolean(
        currentPayment?.methods?.some(
            (m) =>
                m.isPaid ||
                m.installmentItems.some((installment) => installment.paidAt !== null)
        )
    );

    const drawerTitle = isEdit
        ? `Editar pagamento #${currentPayment?.id ?? ""}`
        : `Detalhes do pagamento #${currentPayment?.id ?? ""}`;

    return (
        <EntityDrawer
            open={open}
            title={drawerTitle}
            mode={mode}
            width={{ xs: "100%", sm: 620, md: 760 }}
            onClose={onClose}
            extraActions={
                isView &&
                currentPayment && (
                    <Stack direction="row" spacing={1} alignItems="center">
                        <Tooltip
                            title={
                                isEditBlocked
                                    ? "Não é possível editar: um ou mais métodos já foram pagos"
                                    : ""
                            }
                        >
                            <span>
                                <Button
                                    size="small"
                                    variant="outlined"
                                    startIcon={<Pencil size={14} />}
                                    onClick={onEdit}
                                    disabled={isEditBlocked}
                                >
                                    Editar
                                </Button>
                            </span>
                        </Tooltip>

                        {currentPayment.status === "PENDING" && (
                            <Button
                                size="small"
                                variant="contained"
                                color="success"
                                startIcon={<CheckCircle size={14} />}
                                onClick={() =>
                                    handleStatusChangeWithOptimisticUpdate("CONFIRMED")
                                }
                            >
                                Confirmar
                            </Button>
                        )}
                    </Stack>
                )
            }
        >
            {/* MODO VIEW */}
            {isView && currentPayment && (
                <PaymentView
                    paymentId={currentPayment.id}
                    initialPayment={currentPayment}
                    onPayInstallment={handlePayInstallment}
                />
            )}

            {/* MODO EDIT */}
            {isEdit && (
                <FormProvider {...methods}>
                    <form onSubmit={handleSubmit}>
                        <Stack spacing={3}>
                            <PaymentMethodsBuilder />

                            <Divider />

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                startIcon={
                                    configuring ? (
                                        <CircularProgress size={18} color="inherit" />
                                    ) : (
                                        <CreditCard size={18} />
                                    )
                                }
                                disabled={configuring}
                            >
                                {configuring ? "Salvando..." : "Salvar pagamento"}
                            </Button>
                        </Stack>
                    </form>
                </FormProvider>
            )}
        </EntityDrawer>
    );
}
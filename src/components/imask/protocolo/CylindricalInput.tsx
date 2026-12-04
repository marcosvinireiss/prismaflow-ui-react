import React from "react";
import {
    OpticalMeasureAutocomplete,
    type OpticalMeasureInputProps,
} from "./OpticalMeasureAutocomplete";

const CYL_OPTIONS = Array.from({ length: 33 }, (_, i) => {
    const val = -(i * 0.25);
    return val === 0 ? "0,00" : val.toFixed(2).replace(".", ",");
});

const formatCylindrical = (raw: string): string | null => {
    const cleaned = raw.trim().replace(",", ".");
    const parsed = Number.parseFloat(cleaned);
    if (Number.isNaN(parsed)) return null;

    // Cilíndrico positivo digitado sem sinal é convertido para negativo
    const negativeValue = parsed > 0 ? -parsed : parsed;
    const clamped = Math.min(Math.max(negativeValue, -10), 0);
    const rounded = Math.round(clamped * 4) / 4;
    return rounded === 0 ? "0,00" : rounded.toFixed(2).replace(".", ",");
};

const CylindricalInput: React.FC<OpticalMeasureInputProps> = ({
    label = "Cilíndrico",
    placeholder = "0,00",
    ...props
}) => {
    return (
        <OpticalMeasureAutocomplete
            {...props}
            label={label}
            placeholder={placeholder}
            options={CYL_OPTIONS}
            defaultScrollOption="0,00"
            formatOnBlur={formatCylindrical}
        />
    );
};

export default CylindricalInput;
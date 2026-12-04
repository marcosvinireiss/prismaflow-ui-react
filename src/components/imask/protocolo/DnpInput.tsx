import React from "react";
import {
    OpticalMeasureAutocomplete,
    type OpticalMeasureInputProps,
} from "./OpticalMeasureAutocomplete";

const DNP_OPTIONS = Array.from({ length: 31 }, (_, i) =>
    (25 + i * 0.5).toFixed(1).replace(".", ",")
);

const formatHalfStep = (min: number, max: number) => (raw: string): string | null => {
    const cleaned = raw.trim().replace(",", ".");
    const parsed = Number.parseFloat(cleaned);
    if (Number.isNaN(parsed)) return null;

    const clamped = Math.min(Math.max(parsed, min), max);
    const rounded = Math.round(clamped * 2) / 2;
    return rounded.toFixed(1).replace(".", ",");
};

const DnpInput: React.FC<OpticalMeasureInputProps> = ({
    label = "DNP (mm)",
    placeholder = "32,0",
    ...props
}) => {
    return (
        <OpticalMeasureAutocomplete
            {...props}
            label={label}
            placeholder={placeholder}
            options={DNP_OPTIONS}
            defaultScrollOption="32,0"
            formatOnBlur={formatHalfStep(25, 40)}
        />
    );
};

export default DnpInput;
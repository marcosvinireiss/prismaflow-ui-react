import React from "react";
import {
    OpticalMeasureAutocomplete,
    type OpticalMeasureInputProps,
} from "./OpticalMeasureAutocomplete";

const PELLICLE_OPTIONS = Array.from({ length: 17 }, (_, i) =>
    (i * 0.25).toFixed(2).replace(".", ",")
);

const formatPellicle = (raw: string): string | null => {
    const cleaned = raw.trim().replace(",", ".");
    const parsed = Number.parseFloat(cleaned);
    if (Number.isNaN(parsed)) return null;

    const clamped = Math.min(Math.max(Math.abs(parsed), 0), 4);
    const rounded = Math.round(clamped * 4) / 4;
    return rounded.toFixed(2).replace(".", ",");
};

const PellicleInput: React.FC<OpticalMeasureInputProps> = ({
    label = "Película",
    placeholder = "0,00",
    ...props
}) => {
    return (
        <OpticalMeasureAutocomplete
            {...props}
            label={label}
            placeholder={placeholder}
            options={PELLICLE_OPTIONS}
            formatOnBlur={formatPellicle}
        />
    );
};

export default PellicleInput;
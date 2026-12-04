import React from "react";
import {
    OpticalMeasureAutocomplete,
    type OpticalMeasureInputProps,
} from "./OpticalMeasureAutocomplete";

const OPTICAL_CENTER_OPTIONS = Array.from({ length: 53 }, (_, i) =>
    (14 + i * 0.5).toFixed(1).replace(".", ",")
);

const formatOpticalCenter = (raw: string): string | null => {
    const cleaned = raw.trim().replace(",", ".");
    const parsed = Number.parseFloat(cleaned);
    if (Number.isNaN(parsed)) return null;

    const clamped = Math.min(Math.max(parsed, 14), 40);
    const rounded = Math.round(clamped * 2) / 2;
    return rounded.toFixed(1).replace(".", ",");
};

const OpticalCenterInput: React.FC<OpticalMeasureInputProps> = ({
    label = "Centro óptico (mm)",
    placeholder = "18,0",
    ...props
}) => {
    return (
        <OpticalMeasureAutocomplete
            {...props}
            label={label}
            placeholder={placeholder}
            options={OPTICAL_CENTER_OPTIONS}
            defaultScrollOption="18,0"
            formatOnBlur={formatOpticalCenter}
        />
    );
};

export default OpticalCenterInput;
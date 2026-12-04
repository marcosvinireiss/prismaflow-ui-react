import React from "react";
import {
    OpticalMeasureAutocomplete,
    type OpticalMeasureInputProps,
} from "./OpticalMeasureAutocomplete";

const ADDITION_OPTIONS = Array.from({ length: 15 }, (_, i) => {
    const val = i * 0.25;
    return `+${val.toFixed(2).replace(".", ",")}`;
});

const formatAddition = (raw: string): string | null => {
    const cleaned = raw.trim().replace(",", ".");
    const parsed = Number.parseFloat(cleaned);
    if (Number.isNaN(parsed)) return null;

    const clamped = Math.min(Math.max(Math.abs(parsed), 0), 4);
    const rounded = Math.round(clamped * 4) / 4;
    return `+${rounded.toFixed(2).replace(".", ",")}`;
};

const AdditionInput: React.FC<OpticalMeasureInputProps> = ({
    label = "Adição",
    placeholder = "+0,00",
    ...props
}) => {
    return (
        <OpticalMeasureAutocomplete
            {...props}
            label={label}
            placeholder={placeholder}
            options={ADDITION_OPTIONS}
            formatOnBlur={formatAddition}
        />
    );
};

export default AdditionInput;
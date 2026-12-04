import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    Autocomplete,
    TextField,
    createFilterOptions,
    type SxProps,
    type Theme,
} from "@mui/material";

export interface OpticalMeasureInputProps {
    value: string | null;
    onChange: (v: string | null) => void;
    label?: string;
    placeholder?: string;
    size?: "small" | "medium";
    helperText?: string;
    error?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    sx?: SxProps<Theme>;
}

interface OpticalMeasureAutocompleteProps extends OpticalMeasureInputProps {
    options: string[];
    defaultScrollOption?: string;
    formatOnBlur?: (raw: string) => string | null;
}

const filterOptions = createFilterOptions<string>({
    matchFrom: "any",
    limit: 120,
});

export const OpticalMeasureAutocomplete: React.FC<OpticalMeasureAutocompleteProps> = ({
    value,
    onChange,
    label,
    placeholder = "",
    size = "small",
    helperText = "",
    error,
    disabled = false,
    fullWidth = true,
    sx,
    options,
    defaultScrollOption,
    formatOnBlur,
}) => {
    const [inputValue, setInputValue] = useState(value ?? "");
    const listboxRef = useRef<HTMLUListElement | null>(null);

    useEffect(() => {
        setInputValue(value ?? "");
    }, [value]);

    const scrollToTarget = useCallback(
        (target: string) => {
            const list = listboxRef.current;
            if (!list) return;

            const el = list.querySelector<HTMLElement>(`[data-option-value="${target}"]`);
            if (!el) return;

            list.scrollTop = Math.max(
                0,
                el.offsetTop - list.clientHeight / 2 + el.offsetHeight / 2
            );
        },
        []
    );

    const handleBlur = () => {
        if (!inputValue || inputValue.trim() === "") {
            if (value) onChange(null);
            return;
        }

        if (formatOnBlur) {
            const formatted = formatOnBlur(inputValue);
            if (formatted !== null) {
                setInputValue(formatted);
                if (formatted !== value) onChange(formatted);
                return;
            }
        }

        if (inputValue !== value) {
            onChange(inputValue);
        }
    };

    const hasError = Boolean(error || helperText);

    return (
        <Autocomplete
            freeSolo
            autoHighlight
            fullWidth={fullWidth}
            size={size}
            disabled={disabled}
            options={options}
            filterOptions={filterOptions}
            value={value ?? ""}
            inputValue={inputValue}
            onOpen={() => {
                const target = value || defaultScrollOption;
                if (target) {
                    requestAnimationFrame(() => scrollToTarget(target));
                }
            }}
            onInputChange={(_, newInputValue, reason) => {
                setInputValue(newInputValue);
                if (reason === "clear" || newInputValue === "") {
                    onChange(null);
                }
            }}
            onChange={(_, newValue) => {
                const resolved = typeof newValue === "string" ? newValue : null;
                setInputValue(resolved ?? "");
                onChange(resolved || null);
            }}
            ListboxProps={{
                ref: listboxRef,
                style: { maxHeight: 280 },
            }}
            renderOption={(props, option) => {
                const { key, ...rest } = props;
                return (
                    <li key={key} {...rest} data-option-value={option}>
                        {option}
                    </li>
                );
            }}
            sx={sx}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    placeholder={placeholder}
                    size={size}
                    error={hasError}
                    helperText={helperText}
                    onBlur={handleBlur}
                    inputProps={{
                        ...params.inputProps,
                        inputMode: "decimal",
                        style: {
                            ...params.inputProps?.style,
                            fontVariantNumeric: "tabular-nums",
                        },
                    }}
                />
            )}
        />
    );
};
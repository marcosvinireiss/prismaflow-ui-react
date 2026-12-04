import React, { useEffect, useState } from "react";
import {
    Autocomplete,
    TextField,
    createFilterOptions,
    type AutocompleteInputChangeReason,
    type SxProps,
    type Theme,
} from "@mui/material";

type Props = {
    value: string | null;
    onChange: (v: string | null) => void;
    label?: string;
    placeholder?: string;
    helperText?: string;
    size?: "small" | "medium";
    disabled?: boolean;
    required?: boolean;
    fullWidth?: boolean;
    sx?: SxProps<Theme>;
    onValidationChange?: (isValid: boolean) => void;
};

type ValidationResult = {
    isValid: boolean;
    message: string;
};

const MIN_VALUE = 0;
const MAX_VALUE = 180;

const AXIS_OPTIONS = Array.from({ length: 181 }, (_, i) => `${i}°`);

const filterOptions = createFilterOptions<string>({
    matchFrom: "any",
    limit: 100,
});

const parseAxisValue = (input: string): number => {
    const digits = input.replace(/[^\d]/g, "");
    return parseInt(digits, 10);
};

const formatAxisValue = (value: number): string => {
    return `${value}°`;
};

const validateAxisValue = (
    value: string,
    touched: boolean,
    required: boolean
): ValidationResult => {
    if (!value || value.trim() === "") {
        if (!required) {
            return { isValid: true, message: "" };
        }
        return {
            isValid: false,
            message: touched ? "Campo obrigatório" : "",
        };
    }

    const parsed = parseAxisValue(value);

    if (isNaN(parsed)) {
        return { isValid: false, message: touched ? "Valor inválido" : "" };
    }

    if (parsed < MIN_VALUE || parsed > MAX_VALUE) {
        return {
            isValid: false,
            message: touched
                ? `Valor deve estar entre ${MIN_VALUE}° e ${MAX_VALUE}°`
                : "",
        };
    }

    return { isValid: true, message: "" };
};

export default function AxisInputAutocomplete({
    value,
    onChange,
    label = "Eixo (°)",
    placeholder = "0°",
    size = "small",
    helperText,
    disabled = false,
    required = false,
    fullWidth = true,
    sx,
    onValidationChange,
}: Props) {
    const [inputValue, setInputValue] = useState(value ?? "");
    const [touched, setTouched] = useState(false);

    useEffect(() => {
        setInputValue(value ?? "");
    }, [value]);

    const validation = validateAxisValue(inputValue, touched, required);

    useEffect(() => {
        onValidationChange?.(validation.isValid);
    }, [validation.isValid, onValidationChange]);

    const resolvedHelperText = (() => {
        if (helperText) return helperText;
        if (!disabled && touched && !validation.isValid) return validation.message;
        return "";
    })();

    const hasError = Boolean(
        !disabled && (helperText || (touched && !validation.isValid))
    );

    const handleInputChange = (
        _event: React.SyntheticEvent,
        newInputValue: string,
        reason: AutocompleteInputChangeReason
    ) => {
        if (reason === "clear" || newInputValue === "") {
            setInputValue("");
            onChange(null);
            return;
        }

        if (reason === "input") {
            const digits = newInputValue.replace(/[^\d]/g, "");

            if (!digits) {
                setInputValue("");
                onChange(null);
                return;
            }

            const num = Math.min(Math.max(parseInt(digits, 10), MIN_VALUE), MAX_VALUE);
            const formatted = formatAxisValue(num);

            setInputValue(formatted);
            onChange(formatted);
        }

        if (reason === "reset" || reason === "selectOption") {
            setInputValue(newInputValue);
            onChange(newInputValue);
        }
    };

    const handleChange = (
        _event: React.SyntheticEvent,
        newValue: string | null
    ) => {
        setInputValue(newValue ?? "");
        onChange(newValue);
        setTouched(true);
    };

    const handleBlur = () => {
        setTouched(true);

        if (inputValue && inputValue.trim() !== "") {
            const parsed = parseAxisValue(inputValue);

            if (!isNaN(parsed) && parsed >= MIN_VALUE && parsed <= MAX_VALUE) {
                const formatted = formatAxisValue(parsed);
                setInputValue(formatted);
                onChange(formatted);
            }
        }
    };

    return (
        <Autocomplete
            freeSolo
            autoHighlight
            fullWidth={fullWidth}
            disableClearable={false}
            size={size}
            disabled={disabled}
            options={AXIS_OPTIONS}
            filterOptions={filterOptions}
            isOptionEqualToValue={(option, val) => option === val}
            value={value ?? ""}
            inputValue={inputValue}
            onInputChange={handleInputChange}
            onChange={handleChange}
            sx={sx}
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    placeholder={placeholder}
                    size={size}
                    required={required}
                    disabled={disabled}
                    onBlur={handleBlur}
                    error={hasError}
                    helperText={resolvedHelperText}
                    inputProps={{
                        ...params.inputProps,
                        inputMode: "numeric",
                        style: {
                            ...params.inputProps?.style,
                            fontVariantNumeric: "tabular-nums",
                        },
                    }}
                />
            )}
        />
    );
}
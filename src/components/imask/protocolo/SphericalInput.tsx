import React from "react";
import {
    OpticalMeasureAutocomplete,
    type OpticalMeasureInputProps,
} from "./OpticalMeasureAutocomplete";

function montarOpcoes() {
    const range = 40;
    const step = 0.25;
    const formatter = (n: number) =>
        (n > 0 ? "+" : "") + n.toFixed(2).replace(".", ",");
    const opcoesPos: string[] = [];
    const opcoesNeg: string[] = [];

    for (let v = step; v <= range; v += step) opcoesPos.push(formatter(v));
    for (let v = -step; v >= -range; v -= step) opcoesNeg.push(formatter(v));
    return [...opcoesPos.reverse(), "0,00", ...opcoesNeg];
}

const GRAU_OPTIONS = montarOpcoes();

const formatSpherical = (raw: string): string | null => {
    const cleaned = raw.trim().replace(",", ".");
    const parsed = Number.parseFloat(cleaned);
    if (Number.isNaN(parsed)) return null;

    const clamped = Math.min(Math.max(parsed, -40), 40);
    const rounded = Math.round(clamped * 4) / 4;
    if (rounded === 0) return "0,00";
    return `${rounded > 0 ? "+" : ""}${rounded.toFixed(2).replace(".", ",")}`;
};

const SphericalInput: React.FC<OpticalMeasureInputProps> = ({
    label = "Esférico",
    placeholder = "0,00",
    ...props
}) => {
    return (
        <OpticalMeasureAutocomplete
            {...props}
            label={label}
            placeholder={placeholder}
            options={GRAU_OPTIONS}
            defaultScrollOption="0,00"
            formatOnBlur={formatSpherical}
        />
    );
};

export default SphericalInput;
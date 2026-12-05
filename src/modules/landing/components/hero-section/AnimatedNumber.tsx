import { useEffect, useState } from "react";

type AnimatedNumberProps = {
    value: number;
    duration?: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
};

export default function AnimatedNumber({
    value,
    duration = 1100, // 👈 Altere aqui para mudar o tempo padrão (em milissegundos)
    prefix = "",
    suffix = "",
    decimals = 0,
}: AnimatedNumberProps) {
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        let animationFrameId: number;
        const startTime = performance.now();

        const update = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Curva easeOutCubic para desacelerar suavemente no final
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(value * eased);

            if (progress < 1) {
                animationFrameId = requestAnimationFrame(update);
            } else {
                setDisplayValue(value);
            }
        };

        animationFrameId = requestAnimationFrame(update);

        return () => cancelAnimationFrame(animationFrameId);
    }, [value, duration]);

    const formatted = displayValue.toLocaleString("pt-BR", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });

    return (
        <>
            {prefix}
            {formatted}
            {suffix}
        </>
    );
}
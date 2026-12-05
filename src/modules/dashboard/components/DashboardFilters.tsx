import {
    Box,
    Chip,
    Paper,
    Stack,
    TextField,
    ToggleButton,
    ToggleButtonGroup,
    Typography,
} from "@mui/material";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import {
    endOfMonth,
    endOfWeek,
    endOfYear,
    startOfMonth,
    startOfWeek,
    startOfYear,
} from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarRange } from "lucide-react";
import { useState } from "react";
import { formatLocalIsoDate } from "../hooks/useDashboardController";
import type { DashboardFilters } from "../types/dashboardTypes";

type PeriodPreset = "week" | "month" | "year" | "custom";

function formatDisplayRange(start?: string, end?: string): string | null {
    if (!start || !end) return null;
    const formatPart = (iso: string) => {
        const [y, m, d] = iso.split("-");
        return d && m && y ? `${d}/${m}/${y}` : iso;
    };
    return `${formatPart(start)} até ${formatPart(end)}`;
}

type Props = {
    filters: DashboardFilters;
    onChange: (filters: Partial<DashboardFilters>) => void;
};

export default function DashboardFiltersBar({ filters, onChange }: Props) {
    const [preset, setPreset] = useState<PeriodPreset>("month");
    const [monthValue, setMonthValue] = useState<Date | null>(new Date());
    const [yearValue, setYearValue] = useState<Date | null>(new Date());
    const [weekValue, setWeekValue] = useState<Date | null>(new Date());

    const handlePreset = (
        _: React.MouseEvent<HTMLElement>,
        value: PeriodPreset | null,
    ) => {
        if (!value) return;
        setPreset(value);

        const now = new Date();
        if (value === "month") {
            onChange({
                startDate: formatLocalIsoDate(startOfMonth(now)),
                endDate: formatLocalIsoDate(endOfMonth(now)),
            });
            setMonthValue(now);
        } else if (value === "year") {
            onChange({
                startDate: formatLocalIsoDate(startOfYear(now)),
                endDate: formatLocalIsoDate(endOfYear(now)),
            });
            setYearValue(now);
        } else if (value === "week") {
            onChange({
                startDate: formatLocalIsoDate(startOfWeek(now, { locale: ptBR })),
                endDate: formatLocalIsoDate(endOfWeek(now, { locale: ptBR })),
            });
            setWeekValue(now);
        }
    };

    const handleMonthChange = (date: Date | null) => {
        if (!date) return;
        setMonthValue(date);
        onChange({
            startDate: formatLocalIsoDate(startOfMonth(date)),
            endDate: formatLocalIsoDate(endOfMonth(date)),
        });
    };

    const handleYearChange = (date: Date | null) => {
        if (!date) return;
        setYearValue(date);
        onChange({
            startDate: formatLocalIsoDate(startOfYear(date)),
            endDate: formatLocalIsoDate(endOfYear(date)),
        });
    };

    const handleWeekChange = (date: Date | null) => {
        if (!date) return;
        setWeekValue(date);
        onChange({
            startDate: formatLocalIsoDate(startOfWeek(date, { locale: ptBR })),
            endDate: formatLocalIsoDate(endOfWeek(date, { locale: ptBR })),
        });
    };

    const activeRangeLabel = formatDisplayRange(
        filters.startDate,
        filters.endDate,
    );

    return (
        <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ptBR}>
            <Paper
                elevation={0}
                sx={{
                    p: { xs: 2, sm: 2.5 },
                    mb: 3,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                    bgcolor: "background.paper",
                }}
            >
                <Stack
                    direction={{ xs: "column", md: "row" }}
                    alignItems={{ xs: "flex-start", md: "center" }}
                    justifyContent="space-between"
                    gap={2}
                >
                    <Stack
                        direction="row"
                        alignItems="center"
                        gap={1.5}
                        flexWrap="wrap"
                    >
                        <Stack direction="row" alignItems="center" spacing={0.75}>
                            <CalendarRange size={16} style={{ opacity: 0.7 }} />
                            <Typography
                                variant="subtitle2"
                                fontWeight={600}
                                color="text.secondary"
                            >
                                Período:
                            </Typography>
                        </Stack>

                        <ToggleButtonGroup
                            value={preset}
                            exclusive
                            onChange={handlePreset}
                            size="small"
                            sx={{ height: 36 }}
                        >
                            <ToggleButton value="week">Semana</ToggleButton>
                            <ToggleButton value="month">Mês</ToggleButton>
                            <ToggleButton value="year">Ano</ToggleButton>
                            <ToggleButton value="custom">Personalizado</ToggleButton>
                        </ToggleButtonGroup>

                        {preset === "week" && (
                            <DatePicker
                                label="Semana"
                                value={weekValue}
                                onChange={handleWeekChange}
                                slotProps={{
                                    textField: { size: "small", sx: { width: 185 } },
                                    day: (ownerState) => {
                                        const isInWeek =
                                            weekValue &&
                                            ownerState.day >=
                                            startOfWeek(weekValue, { locale: ptBR }) &&
                                            ownerState.day <=
                                            endOfWeek(weekValue, { locale: ptBR });
                                        return {
                                            sx: isInWeek
                                                ? {
                                                    bgcolor: "primary.main",
                                                    borderRadius: 0,
                                                    color: "primary.contrastText",
                                                }
                                                : {},
                                        };
                                    },
                                }}
                            />
                        )}

                        {preset === "month" && (
                            <DatePicker
                                label="Mês"
                                value={monthValue}
                                onChange={handleMonthChange}
                                views={["year", "month"]}
                                openTo="month"
                                format="MM/yyyy"
                                slotProps={{
                                    textField: { size: "small", sx: { width: 155 } },
                                }}
                            />
                        )}

                        {preset === "year" && (
                            <DatePicker
                                label="Ano"
                                value={yearValue}
                                onChange={handleYearChange}
                                views={["year"]}
                                openTo="year"
                                format="yyyy"
                                slotProps={{
                                    textField: { size: "small", sx: { width: 120 } },
                                }}
                            />
                        )}

                        {preset === "custom" && (
                            <Box
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    flexWrap: "wrap",
                                }}
                            >
                                <TextField
                                    label="Data inicial"
                                    type="date"
                                    size="small"
                                    value={filters.startDate ?? ""}
                                    onChange={(e) =>
                                        onChange({ startDate: e.target.value })
                                    }
                                    slotProps={{ inputLabel: { shrink: true } }}
                                    sx={{ width: 165 }}
                                />
                                <TextField
                                    label="Data final"
                                    type="date"
                                    size="small"
                                    value={filters.endDate ?? ""}
                                    onChange={(e) =>
                                        onChange({ endDate: e.target.value })
                                    }
                                    slotProps={{ inputLabel: { shrink: true } }}
                                    sx={{ width: 165 }}
                                />
                            </Box>
                        )}
                    </Stack>

                    {activeRangeLabel && (
                        <Chip
                            size="small"
                            variant="outlined"
                            label={activeRangeLabel}
                            sx={{
                                fontWeight: 500,
                                color: "text.secondary",
                                borderColor: "divider",
                            }}
                        />
                    )}
                </Stack>
            </Paper>
        </LocalizationProvider>
    );
}
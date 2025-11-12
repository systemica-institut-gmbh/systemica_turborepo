"use client";

import React from "react";
import { Controller, Control, FieldErrors, FieldError } from "react-hook-form";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import { Grid } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";

interface MuiDatePickerProps {
    name: string;
    control: Control<any>;
    errors?: FieldErrors;
    label: string;
    required?: boolean;
    gridSize?: {
        xs?: number;
        sm?: number;
        md?: number;
        xl?: number;
    };
    onChange?: (value: Dayjs | null) => void;
    onBlur?: () => void;
    customValidation?: (value: Dayjs | null) => string | boolean;
    format?: string;
    maxDate?: Dayjs;
    minDate?: Dayjs;
    views?: Array<"year" | "month" | "day">;
    openTo?: "year" | "month" | "day";
    defaultValue?: Dayjs | null;
    className?: string;
    sx?: object;
    value?: Dayjs | null;
}

const DatePicker: React.FC<MuiDatePickerProps> = ({
    name,
    control,
    errors,
    label,
    required = false,
    gridSize = { xs: 12, sm: 12, md: 6, xl: 6 },
    onChange,
    onBlur,
    customValidation,
    format = "DD.MM.YYYY",
    maxDate,
    minDate,
    views = ["year", "month", "day"],
    openTo = "day",
    defaultValue = null,
    className = "pedding-0",
    sx = { pl: 1, width: "100%" },
    value,
    ...otherProps
}) => {
    const muiMaxDate = dayjs("31.12.2099", "DD.MM.YYYY");

    return (
        <Grid size={gridSize} className={className} sx={sx}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <Controller
                    name={name}
                    control={control}
                    defaultValue={defaultValue}
                    rules={{
                        required: required ? "Dieses Feld ist ein Pflichtfeld" : false,
                        validate: (value: Dayjs | null) => {
                            const parsedValue = value
                                ? dayjs.isDayjs(value)
                                    ? value
                                    : dayjs(value as Parameters<typeof dayjs>[0])
                                : null;

                            if (
                                required &&
                                (!parsedValue || !parsedValue.isValid() || parsedValue.isAfter(muiMaxDate))
                            ) {
                                return "Ungültiges Datum";
                            }
                            if (maxDate && parsedValue && parsedValue.isValid() && parsedValue.isAfter(maxDate)) {
                                return `Datum darf nicht nach ${dayjs(maxDate).format(format)} liegen`;
                            }
                            if (minDate && parsedValue && parsedValue.isValid() && parsedValue.isBefore(minDate)) {
                                return `Datum darf nicht vor ${dayjs(minDate).format(format)} liegen`;
                            }
                            if (customValidation && parsedValue) {
                                const result = customValidation(parsedValue);
                                if (typeof result === "string") return result;
                            }
                            return true;
                        },
                    }}
                    render={({ field }) => {
                        const resolvePickerValue = (rawValue: unknown): Dayjs | null => {
                            if (!rawValue) {
                                return null;
                            }

                            if (dayjs.isDayjs(rawValue)) {
                                return rawValue.isValid() ? rawValue : null;
                            }

                            if (
                                rawValue instanceof Date ||
                                typeof rawValue === "string" ||
                                typeof rawValue === "number"
                            ) {
                                const dayjsValue = dayjs(rawValue);
                                return dayjsValue.isValid() ? dayjsValue : null;
                            }

                            return null;
                        };

                        const pickerValue =
                            value !== undefined
                                ? value
                                : resolvePickerValue(field.value as Dayjs | string | Date | null);

                        return (
                            <MuiDatePicker
                                {...otherProps}
                                label={label}
                                format={format}
                                value={pickerValue}
                                onChange={(date: Dayjs | null) => {
                                    field.onChange(date);
                                    onChange?.(date);
                                    onBlur?.();
                                }}
                                maxDate={maxDate}
                                minDate={minDate}
                                views={views}
                                openTo={openTo}
                                slotProps={{
                                    textField: {
                                        fullWidth: true,
                                        onBlur: onBlur,
                                    },
                                }}
                            />
                        );
                    }}
                />
                {errors?.[name] && <span className="validationErr">{(errors[name] as FieldError)?.message}</span>}
            </LocalizationProvider>
        </Grid>
    );
};

export default DatePicker;

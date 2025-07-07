'use client';

import React from 'react';
import {
    FormControl,
    InputLabel,
    Select as MuiSelect,
    MenuItem,
    FormHelperText,
    SelectChangeEvent,
    SxProps,
    Theme
} from '@mui/material';
import { UseFormRegister, UseFormSetValue, FieldValues, Path, Controller, Control } from 'react-hook-form';

interface FieldError {
    type?: string;
    message?: string;
    ref?: any;
}

interface SelectOption {
    value: string | number;
    label: string;
}

// Base MUI Select props without conflicting properties
interface BaseMuiSelectProps {
    id?: string;
    size?: 'small' | 'medium';
    variant?: 'outlined' | 'filled' | 'standard';
    disabled?: boolean;
    autoWidth?: boolean;
    displayEmpty?: boolean;
    multiple?: boolean;
    native?: boolean;
    renderValue?: (value: any) => React.ReactNode;
    MenuProps?: object;
    inputProps?: object;
}

interface CustomSelectProps<TFieldValues extends FieldValues = FieldValues> extends BaseMuiSelectProps {
    name: Path<TFieldValues>;
    label: string;
    options: SelectOption[];
    value?: string | number;
    onChange?: (value: string | number) => void;
    required?: boolean;
    errorText?: string;
    errorObject?: FieldError;
    helperText?: string;
    fullWidth?: boolean;
    className?: string;
    sx?: SxProps<Theme>;
    focusColor?: string;
    gridSize?: {
        xs?: number;
        sm?: number;
        md?: number;
        xl?: number;
    };

    register?: UseFormRegister<TFieldValues>;
    control?: Control<TFieldValues>;
    setValue?: UseFormSetValue<TFieldValues>;
    dispatch?: React.Dispatch<any>;
    state?: {
        step1?: number;
        controlledValues?: Record<string, any>;
        uploadedAttachments?: File[];
        individualParticipation?: any[];
    } | null;
    controlledValuesKey?: string;
}

const Select = <TFieldValues extends FieldValues = FieldValues>({
    name,
    label,
    options = [],
    value = "",
    onChange,
    required = false,
    errorText,
    errorObject,
    helperText,
    fullWidth = true,
    className = "pedding-0",
    sx = { pl: 1 },
    focusColor = "#44A6A7",
    register,
    control,
    setValue,
    dispatch,
    state,
    controlledValuesKey,
    // MUI Select specific props
    size,
    variant,
    disabled,
    autoWidth,
    displayEmpty,
    multiple,
    native,
    renderValue,
    MenuProps,
    inputProps
}: CustomSelectProps<TFieldValues>) => {
    const isError = !!errorObject;

    // Auto-generate error message for required fields if no custom error exists
    const defaultErrorMessage = required && isError && !errorObject?.message && !errorText
        ? "Dieses Feld ist ein Pflichtfeld"
        : "";

    // Priority: errorText > errorObject.message > defaultErrorMessage > helperText
    const displayHelperText = isError
        ? (errorText || errorObject?.message || defaultErrorMessage || helperText)
        : helperText;

    const normalFocusColor = focusColor || '#44A6A7';
    const errorColor = 'var(--color-text-error)';

    const handleChange = (event: SelectChangeEvent<string | number>) => {
        const selectedValue = event.target.value;

        if (onChange) {
            onChange(selectedValue);
        }

        if (setValue && controlledValuesKey) {
            setValue(name, selectedValue as any, {
                shouldValidate: true,
            });
        }

        if (dispatch && state && controlledValuesKey) {
            dispatch({
                type: "CONTROLLED_VALUES",
                payload: {
                    controlledValues: {
                        ...state?.controlledValues,
                        [controlledValuesKey]: selectedValue,
                    },
                },
            });
        }
    };

    const selectSx: SxProps<Theme> = {
        '& .MuiInputLabel-root.Mui-focused': {
            color: isError ? errorColor : normalFocusColor,
        },
        '& .MuiInputLabel-root.Mui-error': {
            color: "#0009",
        },
        '& .MuiOutlinedInput-root': {
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: isError ? errorColor : normalFocusColor,
            },
        },
        '& .MuiOutlinedInput-root.Mui-error': {
            '& .MuiOutlinedInput-notchedOutline': {
                borderColor: "#0000003b",
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: "#0000003b",
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: normalFocusColor,
            },
        },
        // Helper text styling (matches TextField)
        '& .MuiFormHelperText-root.Mui-error': {
            color: errorColor,
            fontSize: '14px',
            marginTop: '4px',
            marginLeft: '10px',
        },
        '& .MuiFormHelperText-root': {
            fontSize: '14px',
            marginTop: '4px',
            marginLeft: '10px',
        },
        ...sx,
    };

    const inputLabelSx = {
        fontFamily: "Inter",
        fontStyle: "normal",
        fontWeight: 400,
        fontSize: 16,
    };

    // If register is provided, use Controller for React Hook Form integration
    if (register && control) {
        return (
            <Controller
                name={name}
                control={control}
                rules={{ required: required ? "Dieses Feld ist ein Pflichtfeld" : false }}
                render={({ field, fieldState }) => (
                    <FormControl
                        className={className}
                        sx={selectSx}
                        fullWidth={fullWidth}
                        error={!!fieldState.error}
                    >
                        <InputLabel
                            id={`${name}-label`}
                            sx={inputLabelSx}
                        >
                            {label}
                        </InputLabel>
                        <MuiSelect
                            {...field}
                            labelId={`${name}-label`}
                            id={name}
                            label={label}
                            onChange={(event) => {
                                field.onChange(event);
                                if (onChange) onChange(event.target.value);
                            }}
                            size={size}
                            variant={variant}
                            disabled={disabled}
                            autoWidth={autoWidth}
                            displayEmpty={displayEmpty}
                            multiple={multiple}
                            native={native}
                            renderValue={renderValue}
                            MenuProps={MenuProps}
                            inputProps={inputProps}
                        >
                            {options.map((option) => (
                                <MenuItem key={option.value} value={option.value}>
                                    {option.label}
                                </MenuItem>
                            ))}
                        </MuiSelect>
                        {(fieldState.error?.message || displayHelperText) && (
                            <FormHelperText>
                                {fieldState.error?.message || displayHelperText}
                            </FormHelperText>
                        )}
                    </FormControl>
                )}
            />
        );
    }

    // Fallback to regular Select without React Hook Form
    return (
        <FormControl
            className={className}
            sx={selectSx}
            fullWidth={fullWidth}
            error={isError}
        >
            <InputLabel
                id={`${name}-label`}
                sx={inputLabelSx}
            >
                {label}
            </InputLabel>
            <MuiSelect
                labelId={`${name}-label`}
                id={name}
                label={label}
                value={value}
                onChange={handleChange}
                size={size}
                variant={variant}
                disabled={disabled}
                autoWidth={autoWidth}
                displayEmpty={displayEmpty}
                multiple={multiple}
                native={native}
                renderValue={renderValue}
                MenuProps={MenuProps}
                inputProps={inputProps}
            >
                {options.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                        {option.label}
                    </MenuItem>
                ))}
            </MuiSelect>
            {displayHelperText && (
                <FormHelperText>
                    {displayHelperText}
                </FormHelperText>
            )}
        </FormControl>
    );
};

export default Select;
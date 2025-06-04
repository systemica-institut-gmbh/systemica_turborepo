'use client';

import React from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateTimePicker as MuiDateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { TextField } from '@mui/material';
import { Dayjs } from 'dayjs';

interface DateTimePickerProps {
    // Core props
    value?: Dayjs | null;
    onChange?: (date: Dayjs | null) => void;
    label?: string;
    format?: string;

    // Styling props
    className?: string;
    sx?: object;

    // Custom render props
    renderInput?: (params: any) => React.ReactNode;

    // MUI DateTimePicker specific props
    ampm?: boolean;
    views?: Array<'year' | 'month' | 'day' | 'hours' | 'minutes'>;
    openTo?: 'year' | 'month' | 'day' | 'hours' | 'minutes';
    maxDate?: Dayjs;
    minDate?: Dayjs;
    maxDateTime?: Dayjs;
    minDateTime?: Dayjs;

    // Validation props
    errorObject?: {
        message?: string;
    };

    // Additional props to forward to the underlying component
    [key: string]: any;
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({
    value,
    onChange,
    label,
    format = 'DD.MM.YYYY HH:mm',
    className,
    sx,
    renderInput,
    ampm = false,
    views = ['year', 'month', 'day', 'hours', 'minutes'],
    openTo = 'day',
    maxDate,
    minDate,
    maxDateTime,
    minDateTime,
    errorObject,
    ...otherProps
}) => {
    // Default styling to match other form components
    const defaultSx = {
        // Input label when focused (normal state)
        '& .MuiInputLabel-root.Mui-focused': {
            color: '#005859',
        },

        // Focused color for input with variant='outlined' (normal state)
        '& .MuiOutlinedInput-root': {
            '&.Mui-focused fieldset': {
                borderColor: '#005859',
            },
        },

        // Merge with any custom sx passed in
        ...sx,
    };

    // List of internal MUI props that should not be passed to DOM elements
    const internalProps = [
        'sectionListRef',
        'areAllSectionsEmpty',
        'clearable',
        'onClear',
        'slots',
        'slotProps',
        'enableAccessibleFieldDOMStructure'
    ];

    // Filter function to remove internal props
    const filterInternalProps = (params: any) => {
        const filtered = { ...params };
        internalProps.forEach(prop => {
            delete filtered[prop];
        });
        return filtered;
    };

    // Default renderInput function if not provided
    const defaultRenderInput = (params: any) => {
        const filteredParams = filterInternalProps(params);
        return (
            <TextField
                {...filteredParams}
                fullWidth
                error={!!errorObject}
                helperText={errorObject?.message}
            />
        );
    };

    // Wrap user's renderInput to filter props automatically
    const wrappedRenderInput = renderInput ? (params: any) => {
        const filteredParams = filterInternalProps(params);
        return renderInput(filteredParams);
    } : defaultRenderInput;

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <MuiDateTimePicker
                {...otherProps}
                label={label}
                format={format}
                value={value}
                onChange={onChange}
                ampm={ampm}
                views={views}
                openTo={openTo}
                maxDate={maxDate}
                minDate={minDate}
                maxDateTime={maxDateTime}
                minDateTime={minDateTime}
                className={className}
                sx={defaultSx}
                enableAccessibleFieldDOMStructure={false}
                slots={{
                    textField: (params: any) => wrappedRenderInput(params),
                }}
                slotProps={{
                    textField: {
                        fullWidth: true,
                        error: !!errorObject,
                        helperText: errorObject?.message,
                    },
                }}
            />
        </LocalizationProvider>
    );
};

export default DateTimePicker; 
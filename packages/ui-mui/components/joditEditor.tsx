'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import { Control, Controller, FieldPath, FieldValues } from 'react-hook-form';

// Dynamically import JoditEditor with no SSR
const JoditEditor = dynamic(() => import('jodit-react'), {
    ssr: false,
    loading: () => <div>Loading editor...</div>
});

export interface JoditEditorConfig {
    placeholder?: string;
    readonly?: boolean;
    toolbarAdaptive?: boolean;
    buttons?: string[];
    statusbar?: boolean;
    height?: number;
    width?: number;
}

export interface JoditEditorProps<T extends FieldValues> {
    name: FieldPath<T>;
    control: Control<T>;
    config?: JoditEditorConfig;
    className?: string;
    required?: boolean;
    errorMessage?: string;
}

const defaultConfig: JoditEditorConfig = {
    placeholder: "Enter your text here...",
    readonly: false,
    toolbarAdaptive: false,
    buttons: [
        "bold",
        "italic",
        "underline",
        "|",
        "ul",
        "ol",
        "|",
        "link",
        "table",
    ],
    statusbar: false,
};

function JoditEditorComponent<T extends FieldValues>({
    name,
    control,
    config = defaultConfig,
    className = "",
    required = false,
    errorMessage,
}: JoditEditorProps<T>) {
    const editor = useRef(null);
    const mergedConfig = { ...defaultConfig, ...config };

    return (
        <div className={className}>
            <Controller
                name={name}
                control={control}
                rules={{ required: required ? "Dieses Feld ist ein Pflichtfeld" : false }}
                render={({ field, fieldState }) => (
                    <>
                        <JoditEditor
                            ref={editor}
                            value={field.value || ''}
                            config={mergedConfig}
                            onBlur={(newContent: string) => {
                                field.onChange(newContent);
                            }}
                            onChange={() => { }} // We handle changes in onBlur
                        />
                        {(fieldState.error || errorMessage) && (
                            <span
                                className="validationErr"
                                style={{
                                    color: '#ef0303',
                                    fontSize: '14px',
                                    marginTop: '4px',
                                }}
                            >
                                {fieldState.error?.message || errorMessage}
                            </span>
                        )}
                    </>
                )}
            />
        </div>
    );
}

export default JoditEditorComponent; 
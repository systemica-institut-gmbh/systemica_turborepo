'use client';

import React, { useState } from "react";
import { useDropzone, DropzoneOptions } from "react-dropzone";
import { useFormContext } from "react-hook-form";

interface FileUploadProps {
    maxSize: number;
    acceptExtensions: string[];
    onDropFun: (files: File[]) => void;
    existingFiles?: File[];
    minFiles?: number;
    maxFiles?: number | string;
    text?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({
    maxSize,
    acceptExtensions,
    onDropFun,
    existingFiles = [],
    minFiles = 1,
    maxFiles = Infinity,
    text = ""
}) => {
    const [customError, setCustomError] = useState<string>("");
    const {
        clearErrors,
        formState: { errors },
    } = useFormContext();

    // Convert maxFiles to number if it's a string
    const maxFilesNum = typeof maxFiles === 'string' ? parseInt(maxFiles, 10) : maxFiles;

    // Create accept object for dropzone
    const acceptObject: Record<string, string[]> = {};
    acceptExtensions.forEach(ext => {
        if (ext.startsWith('application/')) {
            acceptObject[ext] = [];
        } else {
            acceptObject[`${ext}/*`] = [];
        }
    });

    const dropzoneOptions: DropzoneOptions = {
        accept: acceptObject,
        maxSize: maxSize * 1024 * 1024,
        onDrop: (acceptedFiles: File[]) => {
            const isValidFile = acceptedFiles.length > 0 && acceptedFiles.every((file) =>
                acceptExtensions.some((extension) => file.type.startsWith(`${extension}`))
            );

            const invalidFilesBySize = acceptedFiles.filter((file) => file.size > maxSize * 1024 * 1024);

            if (invalidFilesBySize.length > 0) {
                setCustomError(`Einige Dateien überschreiten die maximale Größe von ${maxSize} MB.`);
                return;
            }

            if (isValidFile) {
                const validFiles = acceptedFiles.filter((file) =>
                    acceptExtensions.some((extension) => file.type.startsWith(`${extension}`))
                );
                const updatedFiles = [...existingFiles, ...validFiles];

                if (updatedFiles.length > maxFilesNum) {
                    setCustomError(`Bitte laden Sie nicht mehr als ${maxFilesNum} Datei(en) hoch.`);
                    return;
                }

                if (updatedFiles.length < minFiles) {
                    setCustomError(`Bitte laden Sie mindestens ${minFiles} Datei(en) hoch.`);
                    return;
                }

                onDropFun(updatedFiles);

                clearErrors();
                setCustomError("");
            } else {
                setCustomError(`Nur Dateien des Typs ${acceptExtensions.join(", ")} mit einer Größe von bis zu ${maxSize} MB sind erlaubt.`);
                return;
            }
        },
    };

    const { getRootProps, getInputProps, isDragActive } = useDropzone(dropzoneOptions);

    return (
        <>
            <div {...getRootProps()} className={`fileUpload ${isDragActive ? "active" : ""}`}>
                <input {...getInputProps()} />
                <p className="interFonts text-[#7b7b7b] text-base">
                    {text ? (
                        text
                    ) : (
                        <>
                            Datei hineinziehen <br />
                            oder <span style={{ textDecoration: "underline" }}>Datei auswählen</span>
                        </>
                    )}
                </p>
            </div>
            {errors?.files && (
                <span className="validationErr">
                    {(errors.files as { message?: string })?.message}
                </span>
            )}
            {customError && <p className="validationErr">{customError}</p>}
        </>
    );
};

export default FileUpload; 
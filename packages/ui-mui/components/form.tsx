'use client';

import React, { ReactNode } from 'react';
import {
    useForm,
    UseFormProps,
    FieldValues,
    UseFormReturn,
    FormProvider as RHFFormProvider
} from 'react-hook-form';

interface FormProps<TFieldValues extends FieldValues = FieldValues> {
    children: ReactNode | ((methods: UseFormReturn<TFieldValues>) => ReactNode);
    onSubmit?: (data: TFieldValues) => void | Promise<void>;
    defaultValues?: UseFormProps<TFieldValues>['defaultValues'];
    mode?: UseFormProps<TFieldValues>['mode'];
    reValidateMode?: UseFormProps<TFieldValues>['reValidateMode'];
    resolver?: UseFormProps<TFieldValues>['resolver'];
    shouldFocusError?: UseFormProps<TFieldValues>['shouldFocusError'];
    shouldUnregister?: UseFormProps<TFieldValues>['shouldUnregister'];
    shouldUseNativeValidation?: UseFormProps<TFieldValues>['shouldUseNativeValidation'];
    criteriaMode?: UseFormProps<TFieldValues>['criteriaMode'];
    delayError?: UseFormProps<TFieldValues>['delayError'];
    className?: string;
    id?: string;
    /**
     * If true, renders a div instead of form element (useful when you handle submission manually)
     */
    noFormElement?: boolean;
}

/**
 * Complete Form Component with React Hook Form Integration
 * 
 * This single component handles:
 * - Form creation with useForm
 * - Form validation (built-in + custom resolvers)
 * - Form submission
 * - Error handling
 * - TypeScript support
 * 
 * @example
 * ```tsx
 * <Form<MyFormData>
 *   onSubmit={(data) => console.log(data)}
 *   resolver={zodResolver(schema)}
 * >
 *   {({ register, control, formState: { errors } }) => (
 *     <>
 *       <TextField {...register('name')} errorObject={errors.name} />
 *       <button type="submit">Submit</button>
 *     </>
 *   )}
 * </Form>
 * ```
 */
const Form = <TFieldValues extends FieldValues = FieldValues>({
    children,
    onSubmit,
    defaultValues,
    mode = 'onBlur',
    reValidateMode,
    resolver,
    shouldFocusError = true,
    shouldUnregister,
    shouldUseNativeValidation,
    criteriaMode,
    delayError,
    className,
    id,
    noFormElement = false,
}: FormProps<TFieldValues>) => {
    // Create form instance with all React Hook Form features
    const methods = useForm<TFieldValues>({
        defaultValues,
        mode,
        reValidateMode,
        resolver,
        shouldFocusError,
        shouldUnregister,
        shouldUseNativeValidation,
        criteriaMode,
        delayError,
    });

    // Handle form submission
    const handleSubmit = onSubmit ? methods.handleSubmit(onSubmit) : undefined;

    // Render children (either ReactNode or render prop function)
    const renderChildren = () => {
        if (typeof children === 'function') {
            return children(methods);
        }
        return children;
    };

    // Wrap everything in React Hook Form's FormProvider
    return (
        <RHFFormProvider {...methods}>
            {handleSubmit && !noFormElement ? (
                <form onSubmit={handleSubmit} className={className} id={id}>
                    {renderChildren()}
                </form>
            ) : (
                <div className={className} id={id}>
                    {renderChildren()}
                </div>
            )}
        </RHFFormProvider>
    );
};

export default Form; 
import { z } from 'zod';

export const authCredentialsSchema = z.object({
    email: z.string().email("Ungültige E-Mail"),
    password: z.string().min(1, "Passwort ist erforderlich"),
});

export type AuthCredentialsSchema = z.infer<typeof authCredentialsSchema>;

// Aliases for backward compatibility with existing code
export const loginSchema = authCredentialsSchema;
export const registerSchema = authCredentialsSchema;

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>; 
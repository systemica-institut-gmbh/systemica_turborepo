import { z } from '@blueprint/shared/config/validation/zodConfig';

export const authCredentialsSchema = z.object({
    email: z.string().email("Ungültige E-Mail"),
    password: z.string({ required_error: "Passwort ist erforderlich" }).nonempty("Passwort ist erforderlich"),
});

export type AuthCredentialsSchema = z.infer<typeof authCredentialsSchema>;

// Aliases for backward compatibility with existing code
export const loginSchema = authCredentialsSchema;
export const registerSchema = authCredentialsSchema;

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>; 
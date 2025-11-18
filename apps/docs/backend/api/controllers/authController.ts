import type { Request, Response } from "express";

/**
 * Simple password-based login that validates against a server-side env variable.
 * Keeps the actual password off the client bundle.
 */
export const login = (req: Request, res: Response) => {
    const providedPassword: string | undefined = req.body?.password;
    if (!providedPassword) {
        return res.status(400).json({ success: false, message: "Password is required" });
    }

    const configuredPassword = process.env.DEFAULT_PASSWORD || "maturana";

    if (!configuredPassword) {
        return res.status(500).json({ success: false, message: "Login is not configured" });
    }

    if (providedPassword === configuredPassword) {
        return res.status(200).json({ success: true });
    }

    return res.status(401).json({ success: false, message: "Invalid password" });
};

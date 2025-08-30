import * as bcrypt from "bcryptjs";
import { SupervisorSchema } from "../models/supervisorModel";
import { AuthCredentials, ApiResponse, ForgotPasswordData, ChangePasswordData, ChangeStatusData } from "../types/auth";
import jwt from "jsonwebtoken";
import { SmtpTemplate } from "@blueprint/shared/interfaces/email/smtpInterface";
import sendEmail from "@package/utils/email/sendEmail";
import { ForgotPassword } from "../models/forgotPasswordModel";
import { Supervisee } from "../models/superviseeModel";
import { SupervisionAppointmentHistory } from "../models/supervisionAppointmentHistoryModel";
import { SupervisionAppointment } from "../models/supervisionAppointmentModel";
import { SupervisionAppointmentSummary } from "../models/supervisionAppointmentSummaryModel";

export const registerAdmin = async (data: AuthCredentials): Promise<ApiResponse> => {
    try {
        const { email, password } = data;

        // Check if admin already exists
        const checkExist = await SupervisorSchema.findOne({
            isAdmin: 1,
        });

        const encryptedPassword = await bcrypt.hash(password, 10);

        if (checkExist) {
            // Update existing admin
            checkExist.email = email.toLowerCase();
            checkExist.password = encryptedPassword;
            checkExist.status = 1;
            await checkExist.save();
        } else {
            // Create new admin
            const supervisor = new SupervisorSchema({
                email: email.toLowerCase(),
                password: encryptedPassword,
                isAdmin: 1,
                isFirst: 0,
            });
            await supervisor.save();
        }

        return {
            status_code: 200,
            message: "Registrierung erfolgreich.",
        };
    } catch (error) {
        return {
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        };
    }
};

export const register = async (data: AuthCredentials): Promise<ApiResponse> => {
    try {
        const { email, password } = data;

        // Check if user already exists
        const checkExist = await SupervisorSchema.findOne({
            email: email,
            status: { $in: [0, 1, 2] },
        });

        if (checkExist) {
            return {
                status_code: 400,
                message: "Registrierung fehlgeschlagen.",
            };
        }

        const encryptedPassword = await bcrypt.hash(password, 10);

        const supervisor = new SupervisorSchema({
            email: email.toLowerCase(),
            password: encryptedPassword,
            isAdmin: 0,
        });
        await supervisor.save();

        return {
            status_code: 200,
            message: "Registrierung erfolgreich.",
        };
    } catch (error) {
        return {
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        };
    }
};

export const login = async (data: AuthCredentials): Promise<ApiResponse> => {
    try {
        const { email, password } = data;

        // Validate if user exists
        const user = await SupervisorSchema.findOne({
            email: email,
            status: { $in: [0, 1] },
        }).select("-__v");

        if (!user || user.status === 2 || user.status === 3) {
            return {
                status_code: 400,
                message: "Anmeldung fehlgeschlagen.",
            };
        }

        if (user && (await bcrypt.compare(password, user.password))) {
            // Create token
            const payload = {
                user_id: user._id,
                email,
                exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1 hour expiry
            };
            const token = jwt.sign(payload, process.env.TOKEN_KEY || "secret");
            user.token = token;
            await user.save();
            // Exclude sensitive fields
            const { _id, email: userEmail, isAdmin, isFirst, status, token: userToken } = user.toObject();
            return {
                status_code: 200,
                message: "Anmeldung erfolgreich",
                data: {
                    _id,
                    email: userEmail,
                    isAdmin,
                    isFirst,
                    status,
                    token: userToken,
                },
            };
        }

        return {
            status_code: 400,
            message: "Ungültige E-Mail oder Passwort",
        };
    } catch (error) {
        return {
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        };
    }
};

export const forgotPassword = async (data: ForgotPasswordData): Promise<ApiResponse> => {
    try {
        const { email } = data;
        // Find user by email and status in [0, 1, 2]
        const user = await SupervisorSchema.findOne({
            email: email.toLowerCase(),
            status: { $in: [0, 1, 2] },
        });
        if (!user) {
            return {
                status_code: 404,
                message: "Benutzer nicht gefunden.",
            };
        }
        // Create or update forgot password request record
        let forgotPasswordRecord = await ForgotPassword.findOne({ supervisorId: user._id });
        if (!forgotPasswordRecord) {
            forgotPasswordRecord = new ForgotPassword({ supervisorId: user._id });
            await forgotPasswordRecord.save();
        } else {
            forgotPasswordRecord.createdAt = new Date();
            await forgotPasswordRecord.save();
        }
        // Generate a reset token (JWT)
        const resetToken = jwt.sign({ user_id: user._id, email: user.email }, process.env.TOKEN_KEY || "secret", {
            expiresIn: "1h",
        });
        // Construct reset link
        const resetLink = `${process.env.FRONTEND_URL}reset-password?token=${resetToken}`;
        // Prepare email template
        const emailTemplate: SmtpTemplate = {
            contentFileName: "forgotPassword",
            baseData: {
                emailSubject: "Passwort zurücksetzen",
            },
            greetingsData: {
                recipientGreetingName: user.firstName && user.lastName ? `${user.firstName} ${user.lastName}` : "",
            },
            contentData: {
                link: resetLink,
            },
        };
        await sendEmail({
            email: user.email,
            subject: "Passwort zurücksetzen",
            emailTemplate,
        });
        return {
            status_code: 200,
            message: "Bitte überprüfen Sie Ihre E-Mails",
        };
    } catch (error) {
        return {
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        };
    }
};

export const changePassword = async (data: ChangePasswordData): Promise<ApiResponse> => {
    try {
        const { token, password } = data;
        let payload;
        try {
            payload = jwt.verify(token, process.env.TOKEN_KEY || "secret");
        } catch (err) {
            return {
                status_code: 400,
                message: "Ungültiger oder abgelaufener Token.",
            };
        }
        if (typeof payload !== "object" || !payload || !("user_id" in payload) || !("email" in payload)) {
            return {
                status_code: 400,
                message: "Ungültiger Token-Inhalt.",
            };
        }
        // Check for a forgot password record created within the last 30 minutes
        const now = new Date();
        const thirtyMinutesAgo = new Date(now.getTime() - 30 * 60 * 1000);
        const forgotPasswordRecord = await ForgotPassword.findOne({
            supervisorId: payload.user_id,
            createdAt: { $gte: thirtyMinutesAgo },
        });
        if (!forgotPasswordRecord) {
            return {
                status_code: 400,
                message: "Der Link ist abgelaufen.",
            };
        }
        const user = await SupervisorSchema.findOne({
            _id: payload.user_id,
            email: payload.email,
            status: { $in: [0, 1, 2] },
        });
        if (!user) {
            return {
                status_code: 404,
                message: "Benutzer nicht gefunden.",
            };
        }
        const encryptedPassword = await bcrypt.hash(password, 10);
        user.password = encryptedPassword;
        await user.save();
        // Delete the forgot password record after successful change
        await ForgotPassword.deleteOne({ supervisorId: payload.user_id, createdAt: { $gte: thirtyMinutesAgo } });
        return {
            status_code: 200,
            message: "Passwort erfolgreich geändert.",
        };
    } catch (error) {
        return {
            status_code: 500,
            message: "Etwas ist schief gelaufen.",
            data: error,
        };
    }
};

export const changeStatus = async (id: string, data: ChangeStatusData): Promise<ApiResponse> => {
    try {
        const user = await SupervisorSchema.findById(id);
        if (!user) {
            return {
                status_code: 404,
                message: "User not found.",
            };
        }
        if (user.status !== data.status) {
            if (data.status === 3) {
                await ForgotPassword.deleteMany({ supervisorId: user._id });
                await Supervisee.deleteMany({ supervisorId: user._id });
                await SupervisionAppointmentHistory.deleteMany({ supervisorId: user._id });
                await SupervisionAppointment.deleteMany({ supervisorId: user._id });
                await SupervisionAppointmentSummary.deleteMany({ supervisorId: user._id });
                await SupervisorSchema.deleteOne({ _id: user._id });
                return {
                    status_code: 200,
                    message: "User deleted successfully.",
                };
            } else {
                user.status = data.status;
                await user.save();
                return {
                    status_code: 200,
                    message: data.status === 1 ? "User activated." : "User deactivated.",
                };
            }
        }
        return {
            status_code: 200,
            message: "No status change.",
        };
    } catch (error) {
        return {
            status_code: 500,
            message: "Something went wrong.",
            data: error,
        };
    }
};

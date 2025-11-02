import * as bcrypt from "bcryptjs";
import { SupervisorSchema } from "../api/models/supervisorModel";

/**
 * Initialize admin user on application startup
 * Creates admin user if it doesn't exist, using credentials from environment variables
 *
 * Environment variables required:
 * - ADMIN_EMAIL: Admin user email (stored in 1Password → K8s secret)
 * - ADMIN_PASSWORD: Admin user password (stored in 1Password → K8s secret)
 */
export const initializeAdmin = async (): Promise<void> => {
    try {
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPassword = process.env.ADMIN_PASSWORD;

        // Skip if admin credentials are not configured
        if (!adminEmail || !adminPassword) {
            console.log("ℹ️  Admin credentials not configured. Skipping admin initialization.");
            return;
        }

        // Check if any admin exists
        const existingAdmin = await SupervisorSchema.findOne({
            isAdmin: 1,
        });

        if (existingAdmin) {
            // Check if both email AND password match
            const emailMatches = existingAdmin.email === adminEmail.toLowerCase();
            const passwordMatches = await bcrypt.compare(adminPassword, existingAdmin.password);

            if (emailMatches && passwordMatches) {
                console.log("✅ Admin user already exists with matching credentials. No update needed.");
                return;
            }

            // Email or password changed - delete existing admin to update credentials
            await SupervisorSchema.deleteOne({ _id: existingAdmin._id });
            console.log(`🔄 Admin credentials changed.`);
        }

        // Create new admin user with current credentials
        const encryptedPassword = await bcrypt.hash(adminPassword, 10);

        const adminUser = new SupervisorSchema({
            email: adminEmail.toLowerCase(),
            password: encryptedPassword,
            isAdmin: 1,
            status: 1, // Active
        });

        await adminUser.save();

        console.log(`✅ Admin user ${existingAdmin ? "updated" : "created"} successfully: ${adminEmail}`);
    } catch (error) {
        console.error("❌ Error initializing admin user:", error);
        // Don't throw - let the application continue even if admin creation fails
    }
};

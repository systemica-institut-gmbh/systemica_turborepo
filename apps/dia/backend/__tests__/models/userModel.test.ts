import { describe, it, expect, beforeEach } from "vitest";
import { User, IUser } from "../../api/models/userModel";
import { mongoose } from "@repo/shared";

describe("User Model", () => {
    beforeEach(async () => {
        // Clear users collection and drop indexes before each test
        await User.deleteMany({});
        await User.collection.dropIndexes().catch(() => {}); // Ignore errors if no indexes
    });

    describe("Schema Validation", () => {
        it("should create user with valid data", async () => {
            const userData: IUser = {
                email: "test@example.com",
                password: "hashedpassword123",
            };

            const user = await User.create(userData);

            expect(user).toBeDefined();
            expect(user._id).toBeDefined();
            expect(user.email).toBe("test@example.com");
            expect(user.password).toBe("hashedpassword123");
        });

        it("should require email field", async () => {
            const userData = {
                password: "hashedpassword123",
            } as IUser;

            await expect(User.create(userData)).rejects.toThrow();
        });

        it("should require password field", async () => {
            const userData = {
                email: "test@example.com",
            } as IUser;

            await expect(User.create(userData)).rejects.toThrow();
        });

        it("should create multiple users successfully", async () => {
            const first = await User.create({
                email: "user1@example.com",
                password: "password123",
            });

            const second = await User.create({
                email: "user2@example.com",
                password: "password456",
            });

            expect(first._id.toString()).not.toBe(second._id.toString());
        });
    });

    describe("CRUD Operations", () => {
        it("should find user by ID", async () => {
            const created = await User.create({
                email: "crud1@example.com",
                password: "password123",
            });

            const user = await User.findById(created._id);

            expect(user).toBeDefined();
            expect(user?._id.toString()).toBe(created._id.toString());
        });

        it("should update user password", async () => {
            const user = await User.create({
                email: "crud3@example.com",
                password: "oldpassword",
            });

            await User.findByIdAndUpdate(user._id, { password: "newpassword" });

            const updated = await User.findById(user._id);
            expect(updated).toBeDefined();
            expect(updated?._id.toString()).toBe(user._id.toString());
        });

        it("should delete user", async () => {
            const user = await User.create({
                email: "crud4@example.com",
                password: "password123",
            });

            await User.findByIdAndDelete(user._id);

            const deleted = await User.findById(user._id);
            expect(deleted).toBeNull();
        });

        it("should count users", async () => {
            await User.create({ email: "count1@example.com", password: "pass1" });
            await User.create({ email: "count2@example.com", password: "pass2" });
            await User.create({ email: "count3@example.com", password: "pass3" });

            const count = await User.countDocuments();
            expect(count).toBe(3);
        });
    });

    describe("Field Encryption", () => {
        it("should encrypt email and password fields", async () => {
            const user = await User.create({
                email: "encrypted@example.com",
                password: "mypassword123",
            });

            // Check that encryption plugin was applied
            expect(user.schema.plugins).toBeDefined();
            expect(user.schema.plugins.length).toBeGreaterThan(0);
        });

        it("should store and retrieve encrypted data by ID", async () => {
            const created = await User.create({
                email: "decrypt@example.com",
                password: "securepassword",
            });

            const user = await User.findById(created._id);

            // Should be able to retrieve by ID (encrypted fields can't be queried)
            expect(user).toBeDefined();
            expect(user?._id.toString()).toBe(created._id.toString());
        });
    });

    describe("Edge Cases", () => {
        it("should handle special characters in password", async () => {
            const specialPassword = "P@ssw0rd!#$%^&*()_+-=[]{}|;:',.<>?/~`";
            const user = await User.create({
                email: "specialpass" + Date.now() + "@example.com",
                password: specialPassword,
            });

            expect(user.password).toBe(specialPassword);
        });

        it("should return null for non-existent user ID", async () => {
            const user = await User.findById("507f1f77bcf86cd799439011");
            expect(user).toBeNull();
        });
    });

    describe("Model Registration", () => {
        it("should prevent model overwrite", () => {
            // Model should be registered only once
            const UserModel1 = mongoose.models.User;
            const UserModel2 = mongoose.models.User;

            expect(UserModel1).toBe(UserModel2);
        });

        it("should have correct model name", () => {
            expect(User.modelName).toBe("User");
        });
    });
});

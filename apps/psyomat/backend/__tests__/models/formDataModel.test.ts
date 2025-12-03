import { describe, it, expect } from "vitest";
import { FormDataSchema } from "../../api/models/formDataModel";

describe("FormData Model", () => {
    describe("Schema Validation", () => {
        it("should create form data with required fields", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 1,
                resultData: [
                    { section: "therapieform", data: { TF_1: "answer" } },
                    { section: "hexaco", data: { HH_1: "answer" } },
                ],
            });

            expect(formData).toBeDefined();
            expect(formData.serialNumber).toBe(1);
            expect(formData.resultData).toHaveLength(2);
            expect(formData.createdAt).toBeInstanceOf(Date);
            expect(formData.updatedAt).toBeInstanceOf(Date);
        });

        it("should require resultData field", async () => {
            await expect(FormDataSchema.create({})).rejects.toThrow();
        });

        it("should accept empty array for resultData", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 2,
                resultData: [],
            });

            expect(formData.resultData).toEqual([]);
        });

        it("should accept complex nested data structures", async () => {
            const complexData = [
                {
                    section: "therapieform",
                    data: {
                        question1: "answer1",
                        question2: "answer2",
                        nested: {
                            level1: {
                                level2: "deep value",
                            },
                        },
                    },
                },
            ];

            const formData = await FormDataSchema.create({
                serialNumber: 3,
                resultData: complexData,
            });

            expect(formData.resultData[0].data.nested.level1.level2).toBe("deep value");
        });
    });

    describe("Field Encryption", () => {
        it("should encrypt resultData field", async () => {
            const sensitiveData = [
                {
                    section: "abschluss",
                    data: {
                        EMAIL: "secret@test.com",
                        personalInfo: "sensitive information",
                    },
                },
            ];

            const formData = await FormDataSchema.create({
                serialNumber: 4,
                resultData: sensitiveData,
            });

            // Get raw document from database
            const rawDoc = await FormDataSchema.collection.findOne({ _id: formData._id });

            // Encrypted field should not match plaintext
            expect(rawDoc?.resultData).not.toEqual(sensitiveData);
        });

        it("should decrypt fields when retrieved through schema", async () => {
            const testData = [
                {
                    section: "therapieform",
                    data: { TF_1: "test answer" },
                },
            ];

            const formData = await FormDataSchema.create({
                serialNumber: 5,
                resultData: testData,
            });

            const retrieved = await FormDataSchema.findById(formData._id);

            expect(retrieved?.resultData).toEqual(testData);
        });
    });

    describe("CRUD Operations", () => {
        it("should find form data by ID", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 6,
                resultData: [{ section: "test", data: {} }],
            });

            const found = await FormDataSchema.findById(formData._id);

            expect(found).toBeDefined();
            expect(found?._id).toEqual(formData._id);
        });

        it("should update form data", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 7,
                resultData: [{ section: "test", data: { value: "original" } }],
            });

            formData.resultData[0].data.value = "updated";
            await formData.save();

            const updated = await FormDataSchema.findById(formData._id);

            expect(updated?.resultData[0].data.value).toBe("updated");
        });

        it("should delete form data", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 8,
                resultData: [{ section: "test", data: {} }],
            });

            await FormDataSchema.findByIdAndDelete(formData._id);

            const deleted = await FormDataSchema.findById(formData._id);

            expect(deleted).toBeNull();
        });

        it("should count form data entries", async () => {
            await FormDataSchema.create({ serialNumber: 9, resultData: [{ section: "test1", data: {} }] });
            await FormDataSchema.create({ serialNumber: 10, resultData: [{ section: "test2", data: {} }] });

            const count = await FormDataSchema.countDocuments();

            expect(count).toBeGreaterThanOrEqual(2);
        });

        it("should find form data by date range", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 11,
                resultData: [{ section: "test", data: {} }],
            });

            const startDate = new Date(Date.now() - 24 * 60 * 60 * 1000); // Yesterday
            const endDate = new Date(Date.now() + 24 * 60 * 60 * 1000); // Tomorrow

            const found = await FormDataSchema.find({
                createdAt: { $gte: startDate, $lte: endDate },
            });

            expect(found.length).toBeGreaterThanOrEqual(1);
            expect(found[0]._id).toEqual(formData._id);
        });
    });

    describe("Data Types", () => {
        it("should handle various data types in resultData", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 12,
                resultData: [
                    { section: "arrays", data: { items: ["item1", "item2", "item3"] } },
                    { section: "numbers", data: { score1: 85, score2: 92.5 } },
                    { section: "booleans", data: { completed: true, verified: false } },
                ],
            });

            expect(formData.resultData[0].data.items).toHaveLength(3);
            expect(formData.resultData[1].data.score1).toBe(85);
            expect(formData.resultData[2].data.completed).toBe(true);
            expect(formData.resultData).toHaveLength(3);
        });
    });

    describe("Timestamps", () => {
        it("should set createdAt and updatedAt automatically", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 13,
                resultData: [{ section: "test", data: {} }],
            });

            expect(formData.createdAt).toBeInstanceOf(Date);
            expect(formData.updatedAt).toBeInstanceOf(Date);
        });

        it("should update updatedAt on modification", async () => {
            const formData = await FormDataSchema.create({
                serialNumber: 14,
                resultData: [{ section: "test", data: { value: "original" } }],
            });

            const originalUpdatedAt = formData.updatedAt!;

            await new Promise((resolve) => setTimeout(resolve, 10));

            formData.resultData[0].data.value = "updated";
            await formData.save();

            expect(formData.updatedAt!.getTime()).toBeGreaterThan(originalUpdatedAt.getTime());
        });
    });

    describe("Edge Cases", () => {
        it("should handle non-existent ID and large arrays", async () => {
            const found = await FormDataSchema.findById("507f1f77bcf86cd799439011");
            expect(found).toBeNull();

            const largeData = Array.from({ length: 100 }, (_, i) => ({
                section: `section${i}`,
                data: { question: `answer${i}` },
            }));
            const formData = await FormDataSchema.create({ serialNumber: 15, resultData: largeData });
            expect(formData.resultData).toHaveLength(100);
        });
    });

    describe("Model Properties", () => {
        it("should have correct model and collection names", () => {
            expect(FormDataSchema.modelName).toBe("formData");
            expect(FormDataSchema.collection.name).toBe("formdatas");
        });
    });
});

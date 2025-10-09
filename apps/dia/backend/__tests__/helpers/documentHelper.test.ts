import { describe, it, expect, beforeEach } from "vitest";
import { processRing, getRandomNumber, getRandomUniqueNumber, getInitials } from "../../helpers/documentHelper";
import { GraphDataItem } from "../../types/steps";

describe("Document Helper Functions", () => {
    describe("getRandomNumber", () => {
        it("should generate number within range", () => {
            const result = getRandomNumber(1, 10);
            expect(result).toBeGreaterThanOrEqual(1);
            expect(result).toBeLessThanOrEqual(10);
        });
    });

    describe("getRandomUniqueNumber", () => {
        it("should generate unique number not in existing array", () => {
            const existing: string[] = ["1", "2", "3"];
            const result = getRandomUniqueNumber(1, 5, existing);

            expect(existing).toContain(result);
            expect(["1", "2", "3", "4", "5"]).toContain(result);
        });
    });

    describe("getInitials", () => {
        it("should get initials from full name", () => {
            expect(getInitials("John Doe")).toBe("JD");
        });

        it("should handle empty string", () => {
            expect(getInitials("")).toBe("");
        });
    });

    describe("processRing", () => {
        let ringHTMLTemplate: string;
        let html: string;

        beforeEach(() => {
            // Create a simple HTML template for testing
            ringHTMLTemplate = `
                <div class="clock">
                    <div class="clock-number">1</div>
                    <div class="clock-number">2</div>
                    <div class="clock-number">3</div>
                    <div class="clock-number">4</div>
                    <div class="clock-number">5</div>
                    <div class="clock-number">6</div>
                    <div class="clock-number">7</div>
                    <div class="clock-number">8</div>
                    <div class="clock-number">9</div>
                    <div class="clock-number">10</div>
                    <div class="clock-number">11</div>
                    <div class="clock-number">12</div>
                </div>
            `;

            html = `
                <html>
                    <body>
                        {{RING_PLACEHOLDER}}
                    </body>
                </html>
            `;
        });

        it("should process ring data and replace placeholder", () => {
            const ringData = [
                { name: "John Doe", positive: true },
                { name: "Jane Smith", positive: false },
            ] as GraphDataItem[];

            const result = processRing(ringData, ringHTMLTemplate, "{{RING_PLACEHOLDER}}", html);

            expect(result).toContain("JD");
            expect(result).toContain("JS");
            expect(result).toContain("clock-number-bg-green");
            expect(result).toContain("clock-number-bg-red");
            expect(result).not.toContain("{{RING_PLACEHOLDER}}");
        });

        it("should handle empty ring data", () => {
            const ringData: GraphDataItem[] = [];
            const result = processRing(ringData, ringHTMLTemplate, "{{RING_PLACEHOLDER}}", html);

            expect(result).not.toContain("clock-number-bg-green");
            expect(result).not.toContain("clock-number-bg-red");
        });
    });
});

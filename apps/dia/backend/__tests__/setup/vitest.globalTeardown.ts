/**
 * Global teardown - runs ONCE after ALL test files complete
 * This is where we stop the MongoDB Memory Server instance
 */
export default async function globalTeardown() {
    // MongoDB Memory Server will automatically clean up when process exits
    console.log("🧹 Global teardown - all tests complete");

    // Give MongoDB some time to fully release resources
    await new Promise((resolve) => setTimeout(resolve, 2000));
}

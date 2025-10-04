import rateLimit from "express-rate-limit";

// Default rate limits
const DEFAULT_RATE_LIMIT_MINUTE = 10; // number of minutes
const DEFAULT_RATE_LIMIT_MAX_REQ = 800; // number of request

// Parse environment variables with fallback values
const rateLimitMinute = parseInt(process.env.RATE_LIMIT_MINUTE || DEFAULT_RATE_LIMIT_MINUTE.toString(), 10);
const rateLimitMaxReq = parseInt(process.env.RATE_LIMIT_MAX_REQ || DEFAULT_RATE_LIMIT_MAX_REQ.toString(), 10);

// Validate rate limits
if (isNaN(rateLimitMinute) || rateLimitMinute <= 0) {
    throw new Error("Invalid value for RATE_LIMIT_MINUTE");
}
if (isNaN(rateLimitMaxReq) || rateLimitMaxReq <= 0) {
    throw new Error("Invalid value for RATE_LIMIT_MAX_REQ");
}

// Configure the rate limit
export const apiLimiter = rateLimit({
    windowMs: rateLimitMinute * 60 * 1000,
    max: rateLimitMaxReq,
    keyGenerator: (req) => req.ip || "",
    handler: (req, res) => {
        res.setHeader("Retry-After", Math.ceil(rateLimitMinute * 60));
        res.status(429).json({ error: "Too many requests, please try again later." });
    },
    headers: true,
});

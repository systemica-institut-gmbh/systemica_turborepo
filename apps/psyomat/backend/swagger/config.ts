import swaggerJsdoc from "swagger-jsdoc";

const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "Psy-o-mat® Backend API",
            version: "1.0.0",
            description:
                "Complete API documentation for Psy-o-mat® backend services including form data management, PDF generation, and contact form handling.",
            contact: {
                name: "Psy-o-mat® Team",
                email: "app@psyomat.de",
            },
            license: {
                name: "MIT",
                url: "https://opensource.org/licenses/MIT",
            },
        },
        servers: [
            {
                url: "http://localhost:4006",
                description: "Development server",
            },
            {
                url: "https://api.psy-o-mat.com",
                description: "Production server",
            },
        ],
        components: {
            securitySchemes: {
                TokenAuth: {
                    type: "apiKey",
                    in: "header",
                    name: "authorization",
                    description: "Static token for authentication (STATIC_TOKEN from environment)",
                },
            },
            schemas: {
                ErrorResponse: {
                    type: "object",
                    properties: {
                        message: {
                            type: "string",
                            description: "Error message",
                        },
                        status_code: {
                            type: "integer",
                            description: "HTTP status code",
                        },
                        error: {
                            type: "string",
                            description: "Detailed error information",
                        },
                    },
                },
            },
        },
        security: [
            {
                TokenAuth: [],
            },
        ],
        tags: [
            {
                name: "Form Data",
                description: "Admin operations for form data management",
            },
        ],
    },
    apis: ["./api/routes/*.ts", "./api/controllers/*.ts", "./index.ts"],
};

export const specs = swaggerJsdoc(options);

import swaggerUi from "swagger-ui-express";
import { specs } from "./config";

export const setupSwagger = (app: any) => {
    // Serve Swagger UI
    app.use(
        "/apis-docs",
        swaggerUi.serve,
        swaggerUi.setup(specs, {
            customCss: ".swagger-ui .topbar { display: none }",
            customSiteTitle: "Psy-o-mat® API Documentation",
            customfavIcon: "/favicon.ico",
            swaggerOptions: {
                docExpansion: "list",
                filter: true,
                showRequestHeaders: true,
                tryItOutEnabled: true,
            },
        })
    );

    // Serve Swagger JSON
    app.get("/apis-docs.json", (req: any, res: any) => {
        res.setHeader("Content-Type", "application/json");
        res.send(specs);
    });

    console.log(`📚 Swagger documentation available at: ${process.env.FRONTEND_URL}apis-docs`);
};

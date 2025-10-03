import winston from "winston";
import TransportStream from "winston-transport";
// import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
// import { Resource } from "@opentelemetry/resources";

const MESSAGE = Symbol.for("message");
const LEVEL = Symbol.for("level");

interface LogEntry {
    message: string;
    level: string;
    stack?: string;
    [key: string]: any;
}

const errorToLog = (log: Error): LogEntry => {
    return {
        message: log.message,
        level: "error",
        stack: log.stack,
        [MESSAGE]: log.message ? `${log.message}: ${log.stack}` : log.stack || "",
        [LEVEL]: "error",
    };
};

const errorFormatter = winston.format((info: any) => {
    if (info instanceof Error) {
        return errorToLog(info);
    }
    if (info.stack) {
        info.message = `${info.message}: ${info.stack}`;
    }
    if (info.message && typeof info.message === "object") {
        if (info.message.err instanceof Error) {
            return errorToLog(info.message.err);
        } else {
            info.message = JSON.stringify(info.message);
        }
    }
    return info;
});

const envTag = winston.format((info: any) => {
    const env = process.env.APPLICATION_ENV || "local";
    const taggedLog = { ...info, env };
    info[MESSAGE] = JSON.stringify(taggedLog);
    return info;
});

const createConsoleTransport = () => {
    return new winston.transports.Console({
        format: winston.format.combine(
            winston.format.colorize(),
            winston.format.errors({ stack: true }),
            winston.format.timestamp({
                format: "YYYY-MM-DD hh:mm:ss.SSS A",
            }),
            winston.format.cli({
                colors: {
                    error: "red",
                    warn: "yellow",
                    info: "blue",
                    http: "blue",
                    verbose: "cyan",
                    debug: "white",
                },
                levels: winston.config.npm.levels,
            }),
            winston.format.printf((info: Record<string, any>) => {
                const timestamp = typeof info.timestamp === "string" ? info.timestamp : new Date().toISOString();

                const message = typeof info.message === "string" ? info.message : JSON.stringify(info.message);

                const { level, stack, ...args } = info;
                const ts = timestamp.slice(0, 19).replace("T", " ");

                if (info instanceof Error) {
                    return `${ts} [${level}]: ${message.trim()} ${stack ? `\nStack: ${stack}` : ""}`;
                }

                return `${ts} [${level}]: ${message.trim()}`;
            })
        ),
        handleExceptions: true,
    });
};

// const createLogstashTransport = () => {
//   return new logstash.LogstashTransport({
//     host: 'logstash_demo',
//     port: 1514,
//   });
// };

// export const createOTLPTransport = ({
//   otlpEndpoint,
//   otlpHeaders = {},
// }: {
//   otlpEndpoint: string;
//   otlpHeaders?: Record<string, string>;
// }) => {
//   // Initialize the OTLP log exporter
//   const logExporter = new OTLPLogExporter({
//     url: otlpEndpoint,
//     headers: otlpHeaders,
//   });

//   return new TransportStream({
//     log(info, callback) {
//       // Format the log entry as needed
//       const logEntry = {
//         body: info.message, // Log message
//         severityText: info.level, // Log level
//         attributes: {
//           timestamp: info.timestamp || new Date().toISOString(), // Timestamp
//           ...info, // Any additional fields from the log
//         },
//         hrTime: process.hrtime(),
//         hrTimeObserved: process.hrtime(),
//         resource: Resource.default(),
//         instrumentationScope: { name: "default", version: "1.0.0" },
//         droppedAttributesCount: 0,
//       };

//       // Send log to OTLP
//       logExporter.export([logEntry], () => {
//         callback(); // Mark as completed
//       });
//     },
//   });
// };

const configureTransports = (): winston.transport[] => {
    const transports: winston.transport[] = [];
    transports.push(createConsoleTransport());
    // transports.push(
    //   createOTLPTransport({
    //     otlpEndpoint:
    //       `${process.env.OTLP_EXPORTER_ENDPOINT}v1/logs` ||
    //       "http://localhost:4318/v1/logs",
    //     otlpHeaders: {
    //       Authorization: `Bearer ${process.env.OTLP_EXPORTER_TOKEN || ""}`,
    //     },
    //   })
    // );
    // transports.push(createLogstashTransport());
    return transports;
};

const logger = winston.createLogger({
    exitOnError: false,
    level: process.env.LOG_LEVEL || "http",
    format: winston.format.combine(errorFormatter(), envTag()),
    transports: configureTransports(),
});

export class LoggerStream {
    write(message: string) {
        logger.http(message.substring(0, message.lastIndexOf("\n")));
    }
}

export default logger;

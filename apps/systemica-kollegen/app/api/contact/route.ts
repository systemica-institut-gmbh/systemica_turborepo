import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// SMTP Configuration - read from environment variables at runtime
const SMTP_CONFIG = {
    host: process.env.SMTP_HOST || "stalwart.rrfo.de",
    port: parseInt(process.env.SMTP_PORT || "465", 10),
    secure: process.env.SMTP_SECURE === "true", // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER || "email-configuration@psyomat.de",
        pass: process.env.SMTP_PASSWORD || "",
    },
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { vorname, nachname, telefon, email, kostentraeger, standort, nachricht } = body;

        // Determine location-specific email based on standort
        let locationEmail = process.env.SMTP_TO_EMAIL || "kontakt@systemica-kollegen.de";

        if (standort === "Ulm") {
            locationEmail = "kontakt.ul@systemica-kollegen.de";
        } else if (standort === "Karlsruhe") {
            locationEmail = "kontakt.ka@systemica-kollegen.de";
        } else if (standort === "Stuttgart") {
            locationEmail = "kontakt.s@systemica-kollegen.de";
        }

        // Create transporter
        const transporter = nodemailer.createTransport(SMTP_CONFIG);

        // Email content
        const emailSubject = `Terminanfrage - Neue Kontaktanfrage für ${standort}`;
        const emailBody = `Terminanfrage - Neue Kontaktanfrage

Persönliche Daten:
- Vorname: ${vorname}
- Nachname: ${nachname}
- Telefon: ${telefon}
- E-Mail: ${email}

Anfrage Details:
- Kostenträger: ${kostentraeger}
- Gewünschter Standort: ${standort}

${
    nachricht
        ? `Nachricht:
${nachricht}`
        : ""
}

---`;

        // Send email
        await transporter.sendMail({
            from: process.env.SMTP_FROM_EMAIL || "email-configuration@psyomat.de",
            to: locationEmail,
            subject: emailSubject,
            text: emailBody,
        });

        return NextResponse.json({ success: true, message: "E-Mail erfolgreich versendet" });
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json({ success: false, message: "Fehler beim Versenden der E-Mail" }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

// SMTP Configuration
const SMTP_CONFIG = {
    host: "stalwart.rrfo.de",
    port: 465,
    secure: true, // true for 465, false for other ports
    auth: {
        user: "email-configuration@psyomat.de",
        pass: "LBi@Jue9_8-NjFvexmuJ@PpBR",
    },
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { vorname, nachname, telefon, email, kostentraeger, standort, nachricht } = body;

        // Create transporter
        const transporter = nodemailer.createTransport(SMTP_CONFIG);

        // Email content
        const emailSubject = "Terminanfrage - Neue Kontaktanfrage";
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
            from: "email-configuration@psyomat.de",
            // to: "kontakt@rotter-kollegen.de",
            to: "sandydasari977@gmail.com",
            subject: emailSubject,
            text: emailBody,
        });

        return NextResponse.json({ success: true, message: "E-Mail erfolgreich versendet" });
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json({ success: false, message: "Fehler beim Versenden der E-Mail" }, { status: 500 });
    }
}

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: NextRequest) {
    try {
        const formData = await request.json();

        // Create SMTP transporter
        const transporter = nodemailer.createTransport({
            host: "stalwart.rrfo.de",
            port: 465,
            secure: true,
            auth: {
                user: "email-configuration@psyomat.de",
                pass: "LBi@Jue9_8-NjFvexmuJ@PpBR",
            },
        });

        // Create email content
        const emailBody = `Terminanfrage - Neue Kontaktanfrage

Persönliche Daten:
- Vorname: ${formData.vorname}
- Nachname: ${formData.nachname}
- Telefon: ${formData.telefon}
- E-Mail: ${formData.email}

Anfrage Details:
- Kostenträger: ${formData.kostentraeger}
- Gewünschter Standort: ${formData.standort}

${formData.nachricht ? `Nachricht:\n${formData.nachricht}` : ""}

---`;

        // Send email
        const info = await transporter.sendMail({
            from: "email-configuration@psyomat.de",
            to: "kontakt@rotter-kollegen.de",
            subject: "Terminanfrage - Neue Kontaktanfrage",
            text: emailBody,
            replyTo: formData.email,
        });

        console.log("Email sent:", info.messageId);

        return NextResponse.json({
            success: true,
            message: "Email sent successfully",
        });
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json(
            {
                success: false,
                message: "Failed to send email",
            },
            { status: 500 }
        );
    }
}

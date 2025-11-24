import { NextResponse } from "next/server";

import { sendSMTPMail, type EmailAttachment } from "../utils";
import { UserFormAnswers } from "@/interfaces";
import { submissionEmailMap } from "@/utils/lib";

export async function POST(req: Request) {
    try {
        const formData = await req.formData();

        const customData = formData.get("customData");
        const subjectData = formData.get("subject");

        if (!customData || !subjectData) {
            return NextResponse.json(
                { message: "Ungültige Formulardaten. Bitte versuchen Sie es erneut." },
                { status: 400 }
            );
        }

        const formAnswers: UserFormAnswers = JSON.parse(customData as string);
        const emailSubject: string = JSON.parse(subjectData as string);

        const attachments: EmailAttachment[] = [];

        if (formData.has("file-upload")) {
            const files = formData.getAll("file-upload") as File[];
            for (const file of files) {
                const buffer = Buffer.from(await file.arrayBuffer());
                attachments.push({
                    filename: file.name,
                    content: buffer,
                    contentType: file.type,
                });
            }
        }

        const submissionField = formData.get("submission-email");
        const fallbackEmail = submissionEmailMap.default;
        const submissionEmail =
            typeof submissionField === "string" && submissionField.trim().length ? submissionField : fallbackEmail;

        const smtpId = await sendSMTPMail(submissionEmail, emailSubject, formAnswers, attachments);

        if (!smtpId) {
            return NextResponse.json(
                { message: "E-Mail konnte nicht gesendet werden. Bitte versuchen Sie es erneut." },
                { status: 500 }
            );
        }

        return NextResponse.json({ smtpId });
    } catch (error) {
        console.error("[AMBULANZ FORMS] ❌", error);
        return NextResponse.json(
            { message: "Etwas ist schief gelaufen. Bitte versuchen Sie es erneut." },
            { status: 500 }
        );
    }
}

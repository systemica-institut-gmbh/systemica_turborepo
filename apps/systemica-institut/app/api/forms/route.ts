"use server";

import { EmailAttachment, UserFormAnswers } from "@interfaces/index";
import { sendSMTPMail } from "../utils";
import { submissionEmailMap } from "@utils/lib";
import { NextResponse } from "next/server";

export async function POST(req: any) {
    const formData = await req.formData();

    const formAnswers: UserFormAnswers = JSON.parse(formData.get("customData"));

    const emailSubject = JSON.parse(formData.get("subject"));

    let attachments: EmailAttachment[] = [];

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

    const submissionEmail = formData.has("submission-email")
        ? formData.get("submission-email")
        : submissionEmailMap.default;

    const smtpId = await sendSMTPMail(submissionEmail, emailSubject, formAnswers, attachments);
    if (!smtpId) {
        return NextResponse.json(
            { message: "E-Mail konnte nicht gesendet werden. Bitte versuchen Sie es erneut." },
            { status: 500 }
        );
    }

        return NextResponse.json({ smtpId });
}

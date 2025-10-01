import { createEpcQrCode, type EpcQrCodeParams } from "@repo/shared";

export const DOCS_DEFAULT_CREDITOR_NAME = "Systemica Ambulanz";
export const DOCS_ROTTER_CREDITOR_NAME = "Rotter & Kolleg:innen";
export const DOCS_DEFAULT_IBAN = "DE36100101236698691565";
export const DOCS_ROTTER_IBAN = " DE85110101002097842553";

export async function createQrCode(params: EpcQrCodeParams) {
    const { CreditorName, IBAN, ...rest } = params;
    return createEpcQrCode({
        CreditorName: CreditorName ?? DOCS_DEFAULT_CREDITOR_NAME,
        IBAN: IBAN ?? DOCS_DEFAULT_IBAN,
        ...rest,
    });
}

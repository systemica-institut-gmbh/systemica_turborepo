import createEpcQrCode, { type EpcQrCodeParams } from "@package/utils/qrcode/createEpcQrCode";

export const DOCS_DEFAULT_CREDITOR_NAME = "Systemica Ambulanz";
export const DOCS_DEFAULT_IBAN = "DE36100101236698691565";

export async function createQrCode(params: EpcQrCodeParams) {
    const { CreditorName, IBAN, ...rest } = params;
    return createEpcQrCode({
        CreditorName: CreditorName ?? DOCS_DEFAULT_CREDITOR_NAME,
        IBAN: IBAN ?? DOCS_DEFAULT_IBAN,
        ...rest,
    });
}

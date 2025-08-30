import { generateEpcQrCodeProcessor } from "@blueprint/shared/processors/qrcode/generateEpcQrCodeProcessor";

interface EpcQrCodeParams {
    paymentAmount: string | number;
    invoiceNumber: string;
    BIC?: string;
    CreditorName?: string;
    IBAN?: string;
}

const createEpcQrCode = async ({
    paymentAmount,
    invoiceNumber,
    BIC = "",
    CreditorName = "",
    IBAN = "",
}: EpcQrCodeParams): Promise<string> => {
    return await generateEpcQrCodeProcessor({
        paymentAmount: parseFloat(paymentAmount.toString()),
        invoiceNumber,
        BIC,
        CreditorName,
        IBAN,
    });
};

export default createEpcQrCode;
export type { EpcQrCodeParams };

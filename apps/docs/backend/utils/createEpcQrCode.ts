import { generateEpcQrCodeProcessor } from "@blueprint/shared/processors/qrcode/generateEpcQrCodeProcessor";

const createEpcQrCode = async (
    paymentAmount: string | number,
    invoiceNumber: string,
    BIC: string = "",
    CreditorName: string = "Systemica Ambulanz",
    IBAN: string = "DE36100101236698691565"
): Promise<string> => {
    return await generateEpcQrCodeProcessor({
        paymentAmount: parseFloat(paymentAmount.toString()),
        invoiceNumber,
        BIC,
        CreditorName,
        IBAN
    });
}

export default createEpcQrCode
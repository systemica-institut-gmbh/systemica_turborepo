/**
 * Interface for generating EPC QR Code.
 */
export interface IGenerateQrCode {
  paymentAmount: number;
  invoiceNumber: string;
  BIC?: string;
  CreditorName?: string;
  IBAN?: string;
}

/**
 * Interface for QR Code data elements.
 */
export interface IQrCodeDataElement {
  Version: string;
  Coding: string;
  Identification: string;
  BIC?: string;
}

/**
 * Type alias for an array of QR Code data elements or strings.
 */
export type QrCodeDataArray = Array<keyof IQrCodeDataElement | string>;

/**
 * Enum for QR Code types.
 */
export enum QrCodeType {
  EPC = "EPC",
  BASIC = "BASIC",
}

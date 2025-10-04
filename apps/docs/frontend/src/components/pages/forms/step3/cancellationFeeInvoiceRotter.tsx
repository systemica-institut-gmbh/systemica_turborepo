import { useContext } from "react";
import Image from "next/image";
import { PROBATORIK_AUSFALLHONORAR, THERAPIE_AUSFALLHONORAR, VAT } from "@constants/index";
import { FormContext } from "@context/forms.context";

const CancellationFeeInvoiceRotter: React.FC<{ todaysDate: string }> = ({ todaysDate }) => {
    const { state } = useContext(FormContext);
    const date = new Date();

    const cancellationTreatmentDate = state?.stepAll?.cancellationTreatmentDate
        ? new Date(state.stepAll.cancellationTreatmentDate)
        : new Date();

    const formdata = state?.stepAll;

    return (
        <>
            <div className="content-aus pb0">
                <div className="tworowpa toppaimp relative">
                    <div
                        className="absolute right-0 top-0 z-10 hidden sm:mr-[200px] sm:block md:mr-[180px] lg:mr-[200px] xl:mr-[115px]"
                        style={{ marginTop: "20px" }}
                    >
                        <a href="www.rotter-kollegen.de">
                            <Image src="/rotter.svg" alt="Systemica Rotter" width={90} height={90} />
                        </a>
                    </div>
                    <table className="tworowpart vertoptd">
                        <tbody>
                            <tr>
                                <td className="w70">
                                    <div>
                                        <div style={{ paddingBottom: "20px" }}>
                                            <div className="invoinum darkcolorr">
                                                <div className="headerLeftText">
                                                    {state?.stepAll?.title} {state?.stepAll?.firstName}{" "}
                                                    {state?.stepAll?.lastName}
                                                    <br />
                                                    {state?.stepAll?.streetAndHouseNumber}
                                                    <br />
                                                    {state?.stepAll?.postalCode} {state?.stepAll?.city}
                                                    <br />
                                                </div>
                                            </div>
                                            <div className="RechnungsnummerDiv">
                                                <div className="w-full">
                                                    <div className="austd">Rechnungsnummer</div>
                                                    <div className="Rechnungsnummer">
                                                        {formdata?.biller !== "RotterKollegen"
                                                            ? "AH"
                                                            : "RKAH" +
                                                              date.getDate().toString().padStart(2, "0") +
                                                              (date.getMonth() + 1).toString().padStart(2, "0") +
                                                              date.getFullYear().toString().slice(-2) +
                                                              "XX"}
                                                    </div>
                                                </div>
                                                <div className="hidden w-full sm:block">
                                                    <div className="austd">Rechnungsdatum</div>
                                                    <div className="Rechnungsnummer">{todaysDate}</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div style={{ fontSize: "10.5px" }}>
                                        <div className="drkgrecol hidden sm:block">Rotter & Kolleg:innen</div>
                                        <div
                                            className="invoinum hidden sm:block"
                                            style={{ fontSize: "10.5px", width: "65%" }}
                                        >
                                            <div className="smbma10">
                                                für Privatpraxis für Psychotherapie, Beratung & Coaching.
                                            </div>
                                        </div>
                                    </div>
                                    <div className="RechnungsnummerDiv" style={{ fontSize: "10.5px" }}>
                                        <div className="hidden w-full sm:block">
                                            <div className="drkgrecol hidden sm:block">
                                                Zentrale Telefonnummer <br /> für alle Anfragen
                                            </div>
                                            <div
                                                className="Rechnungsnummer"
                                                style={{ fontSize: "10.5px", paddingTop: "4px" }}
                                            >
                                                0731 718 862 50
                                            </div>
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
            <div style={{ backgroundColor: "#E2F2F2", height: "38px" }}>
                <div className="content-aus">
                    <table className="tworowpart" style={{ height: "38px" }}>
                        <tbody>
                            <tr style={{ height: "100%" }}>
                                <td
                                    style={{
                                        color: "#1E9091",
                                        fontFamily: "Metropolis",
                                        fontWeight: 600,
                                        fontSize: "14px",
                                        textTransform: "uppercase",
                                        width: "33%",
                                    }}
                                >
                                    Bezeichnung
                                </td>
                                <td
                                    style={{
                                        color: "#1E9091",
                                        fontFamily: "Metropolis",
                                        fontWeight: 600,
                                        fontSize: "14px",
                                        textTransform: "uppercase",
                                        width: "32.2%",
                                    }}
                                >
                                    Gesamt €
                                </td>
                                <td style={{ width: "30%" }}></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="content-aus">
                <table className="tworowpart vertoptd" style={{ height: "34px" }}>
                    <tbody>
                        <tr>
                            <td className="w70">
                                <hr
                                    className="mt-[125px] md:mt-[90px]"
                                    style={{
                                        borderTop: "2px solid #6F7680",
                                        position: "absolute",
                                        width: "50%",
                                    }}
                                />
                                <table style={{ marginTop: "11px", borderCollapse: "collapse" }}>
                                    <tr style={{ height: "100%" }}>
                                        <td
                                            style={{
                                                color: "#363F4A",
                                                fontFamily: "Inter Tight",
                                                fontWeight: 400,
                                                fontSize: "14px",
                                                width: "29.5%",
                                                paddingTop: "7px",
                                                paddingBottom: "7px",
                                            }}
                                        >
                                            Ausfallhonorar{" "}
                                            {cancellationTreatmentDate.getDate().toString().padStart(2, "0") +
                                                "." +
                                                (cancellationTreatmentDate.getMonth() + 1).toString().padStart(2, "0") +
                                                "." +
                                                cancellationTreatmentDate.getFullYear()}
                                        </td>
                                        <td
                                            style={{
                                                color: "#363F4A",
                                                fontFamily: "Inter Tight",
                                                fontWeight: 400,
                                                fontSize: "14px",
                                                width: "30%",
                                                paddingTop: "7px",
                                                paddingBottom: "7px",
                                            }}
                                        >
                                            {state?.stepAll?.type === "Probatorik"
                                                ? PROBATORIK_AUSFALLHONORAR.toFixed(2)
                                                : state?.stepAll?.type === "Therapie"
                                                  ? THERAPIE_AUSFALLHONORAR.toFixed(2)
                                                  : (Number(formdata?.amount) || 0).toFixed(2)}{" "}
                                            €
                                        </td>
                                    </tr>
                                    <tr style={{ height: "100%" }}>
                                        <td
                                            style={{
                                                color: "#363F4A",
                                                fontFamily: "Inter Tight",
                                                fontWeight: 400,
                                                fontSize: "14px",
                                                width: "29.5%",
                                                paddingTop: "7px",
                                                paddingBottom: "15px",
                                            }}
                                        >
                                            zzgl. Umsatzsteuer iHv. 19%
                                        </td>
                                        <td
                                            style={{
                                                color: "#363F4A",
                                                fontFamily: "Inter Tight",
                                                fontWeight: 400,
                                                fontSize: "14px",
                                                width: "30%",
                                                paddingTop: "7px",
                                                paddingBottom: "15px",
                                            }}
                                        >
                                            {state?.stepAll?.type === "Probatorik"
                                                ? ((VAT * PROBATORIK_AUSFALLHONORAR) / 100).toFixed(2)
                                                : state?.stepAll?.type === "Therapie"
                                                  ? ((VAT * THERAPIE_AUSFALLHONORAR) / 100).toFixed(2)
                                                  : ((VAT * (Number(formdata?.amount) || 0)) / 100).toFixed(2)}{" "}
                                            €
                                        </td>
                                    </tr>
                                    <tr style={{ height: "100%" }}>
                                        <td
                                            style={{
                                                color: "#363F4A",
                                                fontFamily: "Inter Tight",
                                                fontWeight: 500,
                                                fontSize: "14px",
                                                width: "29.5%",
                                                paddingTop: "15px",
                                                paddingBottom: "7px",
                                                lineHeight: "24px",
                                            }}
                                        >
                                            Gesamtbetrag gemäß <br />
                                            Behandlungsvertrag
                                        </td>
                                        <td
                                            style={{
                                                color: "#363F4A",
                                                fontFamily: "Inter Tight",
                                                fontWeight: 500,
                                                fontSize: "14px",
                                                width: "30%",
                                                paddingTop: "15px",
                                                paddingBottom: "7px",
                                            }}
                                        >
                                            {state?.stepAll?.type === "Probatorik"
                                                ? (
                                                      PROBATORIK_AUSFALLHONORAR +
                                                      (VAT * PROBATORIK_AUSFALLHONORAR) / 100
                                                  ).toFixed(2)
                                                : state?.stepAll?.type === "Therapie"
                                                  ? (
                                                        THERAPIE_AUSFALLHONORAR +
                                                        (VAT * THERAPIE_AUSFALLHONORAR) / 100
                                                    ).toFixed(2)
                                                  : (
                                                        (Number(formdata?.amount) || 0) +
                                                        (VAT * (Number(formdata?.amount) || 0)) / 100
                                                    ).toFixed(2)}{" "}
                                            €
                                        </td>
                                    </tr>
                                    <tr style={{ height: "100%" }}>
                                        <td>
                                            <div style={{ paddingTop: "35px", marginLeft: "-8px" }}>
                                                <Image
                                                    alt="Systemica Docs"
                                                    src="/qrcode.png"
                                                    height="100"
                                                    width="100"
                                                />
                                            </div>
                                        </td>
                                    </tr>
                                </table>
                            </td>

                            <td>
                                <div style={{ paddingTop: "20px", fontSize: "10.5px" }}>
                                    <div className="zentrales">Bankkonto</div>
                                    <div className="zentralesNum">
                                        IBAN <span style={{ paddingLeft: "3px" }}>DE85 1101 0100 2097 8425 53</span>
                                    </div>
                                    <span className="zentralesNum">
                                        BIC <span style={{ paddingLeft: "10px" }}>SOBKDEBBXXX</span>
                                    </span>
                                </div>
                                <div style={{ paddingTop: "28px", fontSize: "10.5px" }}>
                                    <div className="zentrales">Rotter & Kolleg:innen Stuttgart</div>
                                    <div className="zentralesNum">
                                        Martin-Luther-Straße 22
                                        <br />
                                        70372 Stuttgart
                                    </div>
                                </div>
                                <div style={{ paddingTop: "28px", fontSize: "10.5px" }}>
                                    <div className="zentrales">Rotter & Kolleg:innen Karlsruhe</div>
                                    <div className="zentralesNum">
                                        Ettlingerstraße 59
                                        <br />
                                        76137 Karlsruhe
                                    </div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="content-aus">
                <table className="tworowpart vertoptd mb-6" style={{ height: "34px" }}>
                    <tbody>
                        <tr>
                            <td className="w70">
                                <div
                                    style={{
                                        width: "92%",
                                        fontSize: "10.5px",
                                        color: "#6F7680",
                                        lineHeight: "20px",
                                        fontWeight: 400,
                                        fontFamily: "Inter Tight",
                                    }}
                                    className="smtximp8 pt-0 sm:pt-[19.5px]"
                                >
                                    <p>
                                        Wir bitten um eine Überweisung des Rechnungsbetrags unter der Angabe der
                                        Rechnungsnummer als Verwendungszweck innerhalb von 14 Tagen auf das angegebene
                                        Konto. Gerne können Sie den hierfür bereitgestellten QR Code verwenden.
                                    </p>
                                    <p style={{ paddingTop: "20px" }}>
                                        Laut Behandlungsvertrag berechnen wir Ihnen für die versäumte Behandlungssitzung
                                        ein Ausfallhonorar. Sie haben die Möglichkeit vereinbarte Behandlungstermine
                                        spätestens 48 Stunden vor dem Termin abzusagen. Erfolgt die Terminabsage nicht
                                        rechtzeitig innerhalb der vorgenannten Frist, können nicht wahrgenommene oder
                                        versäumte Termine nach §304 und §615 BGB in Rechnung gestellt werden.
                                        <br />
                                        Das Ausfallhonorar wird nicht durch eine Krankenkasse erstattet. Ihnen steht der
                                        Nachweis zu, dass durch die Terminabsage tatsächlich kein Schaden entstanden
                                        ist.
                                    </p>
                                    <p style={{ paddingTop: "20px" }} className="hidden sm:block">
                                        Dieses Rechnungsdokument wurde automatisch erstellt und trägt daher keine
                                        Unterschrift.
                                    </p>
                                </div>
                            </td>
                            <td>
                                <div style={{ marginTop: "-16px", fontSize: "10.5px" }}>
                                    <div className="zentrales">Rotter & Kolleg:innen Ulm</div>
                                    <div className="zentralesNum">
                                        Münsterplatz 40
                                        <br />
                                        89073 Ulm
                                    </div>
                                </div>
                                <div style={{ paddingTop: "42px", fontSize: "10.5px" }}>
                                    <div className="zentrales">Sitz der Gesellschaft</div>
                                    <div className="zentralesNum">
                                        Rotter & Kollegen ist ein Angebot der
                                        <br />
                                        Systemica Institut GmbH
                                        <br />
                                        Einsteinstraße 35
                                        <br />
                                        89077
                                    </div>
                                    <br />
                                    <div className="zentralesNum">
                                        AG Ulm HRB 739461 <br />
                                        USt-ID DE328932264
                                    </div>
                                </div>
                                <div style={{ paddingTop: "28px", fontSize: "10.5px" }}>
                                    <div className="zentrales">www.rotter-kollegen.de</div>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    );
};
export default CancellationFeeInvoiceRotter;

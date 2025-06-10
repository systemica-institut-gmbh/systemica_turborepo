import React, { useContext } from "react";
import { FormContext } from "@context/forms.context";
import Image from "next/image";

interface HeaderProps {
    todaysDate: string;
}

const Header: React.FC<HeaderProps> = ({ todaysDate }) => {
    const { state } = useContext(FormContext);

    return (
        <div className="tworowpa toppaimp">
            <table className="tworowpart vertoptd ">
                <tbody>
                    <tr>
                        <td className="w67">
                            <div>
                                <div className="objecpa2">
                                    <div className="textrowimps22 innerfont">Systemica Institut GmbH ∙ Einsteinstraße 35 ∙ 89077 Ulm</div>
                                    <div className="invoinum darkcolorr">
                                        {state?.stepAll?.salutation} {state?.stepAll?.title} {state?.stepAll?.firstName} {state?.stepAll?.lastName}
                                        <br />
                                        {state?.stepAll?.streetAndHouseNumber}
                                        <br />
                                        {state?.stepAll?.postalCode} {state?.stepAll?.city}
                                        <br />
                                        {state?.stepAll?.country}
                                        <br />
                                    </div>
                                </div>
                            </div>
                        </td>
                        <td>
                            {state?.stepAll?.step1 !== 12 && state?.stepAll?.step1 !== 14 && (
                                <>
                                    <div className="logopa">
                                        <a href="https://systemica-institut.de/">
                                            <Image src="/systemica.png" alt="Systemica Docs" width={85} height={19} />
                                        </a>
                                    </div>
                                    <div className="font8c">
                                        <div className="drkgrecol pt30">Systemisch-integrative Psychotherapie</div>
                                        <div className="invoinum font8c">
                                            <div className="smbma">
                                                Anerkannte Ausbildungsstätte nach § 6 des
                                                <br />
                                                Psychotherapeutengesetzes
                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}
                            <div className={`datepaim ${state?.stepAll?.step1 === 12 || state?.stepAll?.step1 === 14 ? "!pt-[95px] !text-right" : ""}`}>{todaysDate}</div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    );
};

export default Header; 
import { useContext } from "react";
import { CompletionCertificateFormData, ProcessedPracticalActivityData, PracticalActivityData } from "@app-types/forms";
import { FormContext } from "@context/forms.context";

function isValidDate(d: unknown): d is Date {
    return d instanceof Date && !isNaN(d.getTime());
}

const CompletionCertificate = () => {
    const { state } = useContext(FormContext);

    // Use unknown cast to avoid TS error about type overlap
    const completionCertificate = (state?.stepAll as unknown as CompletionCertificateFormData) || {};
    const practicalActivity = (completionCertificate.practicalActivity as unknown as ProcessedPracticalActivityData[]) || [];
    const practicalActivity2 = (completionCertificate.practicalActivity2 as unknown as ProcessedPracticalActivityData[]) || [];

    const filteredPracticalActivity = practicalActivity.filter((item: ProcessedPracticalActivityData) => Number(item.scopePT) > 0);
    const filteredPracticalActivity2 = practicalActivity2.filter((item: ProcessedPracticalActivityData) => Number(item.scopePT) > 0);

    const credits = [
        { label: "Praktische Tätigkeit I", key: "practicalActivityCreditScope" },
        { label: "Praktische Tätigkeit II", key: "practicalActivityCredit2Scope" },
        { label: "Theoretischen Ausbildung", key: "theoreticalTrainingCreditScope" },
        { label: "Praktische Ausbildung Behandlungseinheiten", key: "treatmentUnitsCreditScope" },
        { label: "Praktische Ausbildung Supervisionseinheiten", key: "supervisionUnitsCreditScope" },
        { label: "Praktische Ausbildung Einzelsupervisionen", key: "individualSupervisionCreditScope" },
        { label: "Selbsterfahrung", key: "selfExperienceCreditScope" },
        { label: "Freie Spitze", key: "freePeakCreditScope" },
    ];

    return (
        <>
            <div className="invoinum spbot">
                {completionCertificate?.salutation} {completionCertificate?.title} {completionCertificate?.firstName} {completionCertificate?.lastName}
                <br />
                geb. am {completionCertificate?.birthDate as string} in {completionCertificate?.birthPlace}
            </div>

            <div className="invoinum spbot">hat regelmäßig und mit Erfolg.</div>

            <ol className="mt-4 pl-3.5" style={{ listStyle: "auto" }}>
                {(filteredPracticalActivity?.length > 0 || filteredPracticalActivity2?.length > 0) && (
                    <li className="invoinum">
                        an der <span className="text-[#363F4A] font-medium">Praktischen Tätigkeit</span> nach § 2 der Ausbildungs- und Prüfungsverordnung für Psychologische
                        Psychotherapeuten (PsychTh-APrV) nach § 2 Abs. 2 Nr. 1{" "}
                        {filteredPracticalActivity?.map((item, index, array) => (
                            <span key={index}>
                                in der Einrichtung {item.cooperationPartnerPT} in der Zeit vom {isValidDate(item.startDatePT) ? item.startDatePT.toLocaleDateString() : (item.startDatePT || "")} bis {isValidDate(item.endDatePT) ? item.endDatePT.toLocaleDateString() : (item.endDatePT || "")} teilgenommen und dabei{" "}
                                {item.scopePT} Stunden
                                {index !== array.length - 1 ? " und " : " "}
                            </span>
                        ))}
                        {filteredPracticalActivity2?.length > 0 ? (
                            <>
                                abgeleistet sowie in der Einrichtung nach § 2 Abs. 2 Nr. 2{" "}
                                {filteredPracticalActivity2?.map((item, index, array) => (
                                    <span key={index}>
                                        {item.cooperationPartnerPT} in der Zeit vom {isValidDate(item.startDatePT) ? item.startDatePT.toLocaleDateString() : (item.startDatePT || "")} bis {isValidDate(item.endDatePT) ? item.endDatePT.toLocaleDateString() : (item.endDatePT || "")} teilgenommen und dabei {item.scopePT} Stunden
                                        {index !== array.length - 1 ? " und " : " "}
                                    </span>
                                ))}
                                abgeleistet. Sie/Er erfüllt damit die Anforderungen des § 2 Abs. 3.
                            </>
                        ) : (
                            <>abgeleistet.</>
                        )}
                    </li>
                )}

                {Number(completionCertificate.theoreticalTrainingScope) > 0 && (
                    <li className="invoinum">
                        an der <span className="text-[#363F4A] font-medium">Theoretischen Ausbildung </span> nach § 3 der PsychTh-APrV mit den dazu vorgeschriebenen
                        Veranstaltungen im Umfang von {completionCertificate?.theoreticalTrainingScope} Stunden teilgenommen.
                    </li>
                )}

                {(Number(completionCertificate?.treatmentUnitsScope) > 0 ||
                    Number(completionCertificate?.supervisionUnitsScope) > 0 ||
                    Number(completionCertificate?.individualSupervisionScope) > 0) && (
                        <li className="invoinum">
                            an der <span className="text-[#363F4A] font-medium">Praktischen Ausbildung</span> nach § 4 der PsychTh-APrV mit{" "}
                            {completionCertificate?.treatmentUnitsScope} Behandlungsstunden und {completionCertificate?.supervisionUnitsScope}{" "}
                            Supervisionsstunden, davon {completionCertificate?.individualSupervisionScope} Stunden Einzelsupervision, bei den Supervisor:innen{" "}
                            {completionCertificate?.supervisors} teilgenommen und sechs schriftliche Falldarstellungen über eigene Patient:innenbehandlungen vorgelegt.
                        </li>
                    )}

                {Number(completionCertificate?.selfExperienceScope) > 0 && (
                    <li className="invoinum">
                        an der <span className="text-[#363F4A] font-medium">Selbsterfahrung</span> nach § 5 der PsychTh-APrV mit{" "}
                        {completionCertificate?.selfExperienceScope} Stunden bei den Selbsterfahrungsleiter:innen {completionCertificate?.selfExperienceInstructors}{" "}
                        teilgenommen.
                    </li>
                )}
                {Number(completionCertificate?.freePeakScope) > 0 && (
                    <li className="invoinum">
                        an der <span className="text-[#363F4A] font-medium">Freien Spitze</span> im Umfang von {completionCertificate?.freePeakScope} Stunden
                        teilgenommen.
                    </li>
                )}
            </ol>

            <table className="tworowpart vertoptd mt-4">
                <tbody>
                    <tr>
                        <td className="invoinum"> Die Ausbildung ist - nicht - über die nach § 6 Abs. 1 der PsychTh-APrV zulässigen Fehlzeiten unterbrochen worden.</td>
                    </tr>
                </tbody>
            </table>

            {completionCertificate?.trainingCompleted && (
                <table className="tworowpart vertoptd mt-4">
                    <tbody>
                        <tr>
                            <td className="invoinum">Sie/Er hat die vorgeschriebene Mindeststundenzahl von 4.200 Stunden erreicht.</td>
                        </tr>
                    </tbody>
                </table>
            )}

            {completionCertificate?.gotCredit && (
                <table className="tworowpart vertoptd mt-4">
                    <tbody>
                        <tr>
                            <td className="invoinum">
                                Gemäß § 5 Abs. 3 PsychThG (1998, alte Fassung) i. V. mit § 27 PsychThG (neue Fassung) wurden {completionCertificate?.title}{" "}
                                {completionCertificate?.firstName} {completionCertificate?.lastName} folgende Bestandteile einer anderen abgeschlossenen Ausbildung angerechnet:
                            </td>
                        </tr>

                        {credits.map(({ label, key }) => {
                            const value = Number(completionCertificate?.[key as keyof CompletionCertificateFormData]);
                            return value > 0 ? (
                                <tr key={key}>
                                    <td className="invoinum">
                                        {label} <span className="text-[#363F4A] font-medium">{value} UE</span>
                                    </td>
                                </tr>
                            ) : null;
                        })}
                    </tbody>
                </table>
            )}
        </>
    );
};

export default CompletionCertificate; 
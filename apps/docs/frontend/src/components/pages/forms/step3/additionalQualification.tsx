import { FormContext } from "@context/forms.context";
import Image from "next/image";
import { useContext, useState } from "react";

const AdditionalQualification = ({ todaysDate }: { todaysDate: string }) => {
  const { state } = useContext(FormContext);
  const additionalQualificationOption = state?.controlledValues?.additionalQualificationOption || {
    emdr: false,
    childAndAdolescentPsychotherapy: false,
    groupPsychotherapy: false,
    pmrAutogenicTrainingAndHypnosis: false,
  };
  const procedure = state?.controlledValues?.procedure || "";

  const [currentIndex, setCurrentIndex] = useState(0);

  const personalInfo = (
    <div>
      <div className="objecpa2">
        <div className="spanText c6f7680">
          <div className="headerLeftText">
            <p className="angaben !pb-0">
              {state?.stepAll?.title} {state?.stepAll?.firstName} {state?.stepAll?.lastName}
            </p>
            {state?.stepAll?.streetAndHouseNumber}
            <br />
            {state?.stepAll?.postalCode} {state?.stepAll?.city}
            <br />
            {state?.stepAll?.country}
            <br />
          </div>
        </div>
      </div>
    </div>
  );

  const title = (
    <div className="tworowpa toppaimp">
      <table className="tworowpart vertoptd">
        <tbody>
          <tr>
            <td className="auslagenerstattungsbeleg-pre">Zusatzqualifizierung</td>
          </tr>
        </tbody>
      </table>
    </div>
  );

  const signatureSection = (
    <>
      <div>
        <div className="invoinum">Ulm, den {todaysDate}</div>
        <Image src="/sign_stamp.png" alt="signature" width="265" height="90" style={{ width: 265, height: 90, marginLeft: "-8px" }} />
        <div className="invoinum">Psychotherapeutischer Direktor</div>
      </div>
      <div className="flex justify-end pt-14">
        <Image src="/stamp.png" alt="signature" width="100" height="100" className="block" />
      </div>
    </>
  );

  const qualifications = [
    {
      key: "emdr" as keyof typeof additionalQualificationOption,
      title: "Eye Movement Desensitization and Reprocessing (EMDR)",
      subtitle: "",
      description: `Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Behandlung der posttraumatischen Belastungsstörung und in der Eye-Movement-Desensitization and Reprocessing (EMDR) als Psychotherapiemethode für posttraumatische Belastungsstörungen bei Erwachsenen als Einzeltherapie, einschließlich der eigenständigen Anwendung der EMDR in Patientenbehandlungen, erworben.`,
    },
    {
      key: "childAndAdolescentPsychotherapy" as keyof typeof additionalQualificationOption,
      title: `Kinder- und Jugendlichenpsychotherapie in der ${procedure}`,
      subtitle:
        "Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Behandlung von Kindern und Jugendlichen erworben.",
      description: `im Umfang von mindestens 200 Stunden eingehende theoretische Kenntnisse und Erfahrungen in der Einzelpsychotherapie, einschließlich der Entwicklungspsychologie, der Lernpsychologie, der verfahrensspezifischen Grundlagen psychischer Störungen und Psychodiagnostik bei Kindern und Jugendlichen und der verfahrensspezifischen Anwendung psychotherapeutischer Methoden und Techniken; mindestens 200 Therapieeinheiten eingehende praktische Erfahrungen und Fertigkeiten durch Patientenbehandlungen bei Kindern und Jugendlichen in mindestens drei Behandlungsfällen, davon mindestens ein Behandlungsfall in Langzeittherapie mit einer Mindestbehandlungsdauer entsprechend dem ersten Bewilligungsschritt für eine Langzeittherapie gemäß § 30 Psychotherapie-Richtlinie für das jeweilige Psychotherapieverfahren und mindestens ein Behandlungsfall in Kurzzeittherapie und mindestens 50 Stunden Supervision der Patientenbehandlungen.`,
    },
    {
      key: "groupPsychotherapy" as keyof typeof additionalQualificationOption,
      title: `Psychotherapie in Gruppen in der ${procedure}`,
      subtitle:
        "Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Gruppenpsychotherapie erworben.",
      description: `im Umfang von mindestens 48 Stunden eingehende theoretische Kenntnisse in der Gruppenpsychotherapie und Gruppendynamik, einschließlich der verfahrens- und altersspezifischen Anwendung psychotherapeutischer Methoden und Techniken; mindestens 40 Doppelstunden Gruppenselbsterfahrung im jeweiligen Psychotherapieverfahren; mindestens 60 Therapieeinheiten eingehende praktische Erfahrungen und Fertigkeiten durch Patientenbehandlungen in kontinuierlicher Gruppenbehandlung im jeweiligen Psychotherapieverfahren, auch in mehreren Gruppen, und mindestens 30 Stunden Supervision der Patientenbehandlungen.`,
    },
    {
      key: "pmrAutogenicTrainingAndHypnosis" as keyof typeof additionalQualificationOption,
      title: "Progressive Muskelrelaxation nach Jacobson (PMR), Autogenes Training (AT), Hypnose",
      subtitle:
        "Die Ausbildungsteilnehmer:in hat im Zuge der Ausbildung zur Psychologischen Psychotherapeut:in eingehende Kenntnisse, Erfahrungen und Fertigkeiten in der Anwendung folgender Methoden und Maßnahmen der Psychosomatischen Grundversorgung erworben:",
      description: [
        { subtitle: "Progressive Muskelrelaxation nach Jacobson (PMR)", text: "als Einzel- und Gruppenbehandlung" },
        { subtitle: "Autogenes Training (AT)", text: "als Einzel- und Gruppenbehandlung" },
        { subtitle: "Hypnose", text: "als Einzelbehandlung" },
      ],
    },
  ];

  // Filter qualifications based on additionalQualificationOption values
  const filteredQualifications = qualifications.filter((q) => additionalQualificationOption[q.key]);

  const handleNext = () => setCurrentIndex((prev) => Math.min(prev + 1, filteredQualifications.length - 1));
  const handlePrev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));

  return (
    <div className="pagewrap">
      <div className="pagecont">
        <div className="pagehe">
          <div className="contentZusatzqualifizierung !pb-8 relative flex">
            {/* Vertical Line */}
            <div className="absolute left-[40px] top-[130px] h-[calc(100%-170px)] w-[1px] bg-[#005859] hidden md:block"></div>

            {/* Main Content */}
            <div className="flex-1 pl-3">
              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mb-4">
                <button onClick={handlePrev} type="button" disabled={currentIndex === 0} className="text-lg font-bold py-2 text-[#005859] ml-[-26px]">
                  &lt;
                </button>
                <span className="text-lg font-semibold text-[#005859]">
                  {currentIndex + 1} / {filteredQualifications.length}
                </span>
                <button
                  onClick={handleNext}
                  type="button"
                  disabled={currentIndex === filteredQualifications.length - 1}
                  className="text-lg font-bold py-2 text-[#005859]">
                  &gt;
                </button>
              </div>

              {/* Display Single Qualification */}
              {(() => {
                const currentQualification = filteredQualifications[currentIndex];
                if (!currentQualification) return null;
                const { key, title: subT, subtitle, description } = currentQualification;
                if (!additionalQualificationOption[key]) return null;

                return (
                  <>
                    <div style={{ minHeight: "290px" }}>
                      {title}
                      <div className="tworowpa">
                        <table className="tworowpart vertoptd">
                          <tbody>
                            <tr>
                              <td>{personalInfo}</td>
                            </tr>
                          </tbody>
                        </table>
                        <div className="spanText c6f7680">
                          <div className="headerLeftText">{subtitle}</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ minHeight: "350px" }}>
                      {Array.isArray(description) ? (
                        description.map(({ subtitle: ssubtitle, text }, index) => (
                          <div key={index}>
                            <div className="greendot zusatzqualifizierung pt-6">{ssubtitle}</div>
                            <div className="spanText c6f7680 pt-4">
                              <div className="headerLeftText">{text}</div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <>
                          <div className="greendot zusatzqualifizierung pt-6">{subT}</div>
                          <div className="spanText c6f7680 pt-4">
                            <div className="headerLeftText">{description}</div>
                          </div>
                        </>
                      )}
                    </div>
                    {signatureSection}
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditionalQualification;

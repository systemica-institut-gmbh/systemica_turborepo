import React, { useEffect } from "react";
import Image from "next/image";
import { useStepContext } from "@context/stepContext";
import ProgressBarHeader from "@components/progressBar/header";
import { BFortfahren } from "@components/button/button";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Psyomat",
    description:
        "Der Psy-o-mat® ist eine internetbasierte Entscheidungshilfe für die Wahl des passenden Richtlinienverfahrens für die Aus- oder Weiterbildung zur Psychotherapeut:in. Psychologiestudierenden und designierten Psychotherapeut:innen bietet der Psy-o-mat® die Möglichkeit, unkompliziert Ihre Übereinstimmung mit den verschiedenen Richtlinienverfahren zu ermitteln. Die Bearbeitung ist kostenfrei möglich.",
};

const CubeRotationInstruction = () => {
    const { activeStep, nextStep, setAssessmentData } = useStepContext();

    const handleSubmit = () => {
        if (activeStep === 4) {
            let date = new Date().toISOString();
            // Store cognitive time in assessment data
            setAssessmentData({
                assestment_1a_1: date,
                assestment_1a_2: "",
            });
        }
        nextStep();
    };

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [activeStep]);

    return (
        <>
            <ProgressBarHeader percentage={30} />

            <div className="m-auto max-w-[1140px]">
                <div className="m-auto !mt-[32px] px-[12px] pb-[100px] md:!mt-[64px] md:px-0">
                    <h2 className="relative px-[16px] text-left text-lg font-bold text-[#282828] md:px-0 md:text-center">
                        Würfelrotationstest (WOT)
                    </h2>

                    <div className="m-auto rounded-[8px] md:!mt-[24px] md:w-[90%] md:shadow-[0px_0px_10px_0px_rgba(17,17,17,0.25)]">
                        <div className="border-b-[1px] border-b-[#D9D9D9] p-[16px] md:p-[24px]">
                            <h6 className="mt-0 text-base font-semibold text-[#565656] md:mt-[12px]">Instruktion</h6>
                            <p className="mt-[12px] text-base font-normal text-[#646464]">
                                Bei dem folgenden Würfelrotationstest sehen Sie auf dem oberen Bildschirmteil denselben
                                Würfel aus drei unterschiedlichen Perspektiven. Auf den Flächen des Würfels ist jeweils
                                ein Symbol abgebildet. Es gibt sechs verschiedene Symbole. Jedes Symbol ist nur einmal
                                auf dem Würfel abgebildet.
                            </p>
                            <p className="mt-[20px] text-base font-normal text-[#646464]">
                                Ein Symbol kann sich in der Mitte oder in den Ecken der jeweiligen Würfelfläche
                                befinden. Unterhalb des dreidimensionalen Würfels finden Sie einen ausgeklappten Würfel,
                                bzw. ein Würfelnetz. Ihre Aufgabe ist es zu entscheiden, ob das Würfelnetz dem darüber
                                abgebildeten Würfel entspricht. Berücksichtigen Sie dabei auch die Position der Symbole
                                auf den Flächen. Um es etwas schwieriger zu machen, sind auf dem Würfelnetz nicht alle
                                sechs Symbole abgebildet. Ihnen können daher nur die sichtbaren Symbole als Orientierung
                                dienen.
                            </p>
                            <p className="mt-[20px] text-base font-normal text-[#646464]">
                                Wenn Sie glauben, dass Würfel und Würfelnetz zusammen passen, klicken Sie auf „stimmt
                                überein“. Andernfalls klicken Sie auf „stimmt nicht überein“. Nachdem Sie sich für eine
                                Option entschieden haben, geht es automatisch weiter.
                            </p>
                        </div>

                        <div className="border-b-[1px] border-b-[#D9D9D9] p-[20px] lg:p-[48px_0px_48px_42px]">
                            <Image
                                width={506}
                                height={159}
                                src="/Assets/Images/cubes/EXAMPLE_Itemtest_0a.png"
                                alt="examplea"
                                className="m-auto w-[93%] md:w-[67%]"
                            />
                            <br />
                            <Image
                                width={204}
                                height={272}
                                src="/Assets/Images/cubes/EXAMPLE_Itemtest_0a_R.png"
                                alt="exampleaR"
                                className="m-auto w-[40%] md:w-[27%]"
                            />
                            <div className="mt-[77px]">
                                <h6 className="text-base font-semibold text-[#565656]">Beispiel</h6>
                                <p className="mt-[12px] text-base font-normal text-[#646464]">
                                    Durch Rotieren und Ausklappen des dreidimensionalen Würfels ergibt sich das darunter
                                    abgebildete Würfelnetz. Daher ist „stimmt überein“ die richtige Antwort. Als
                                    alternative Lösungsstrategie können Sie das ausgeklappte Würfelnetz in Ihrer
                                    Vorstellung an den zusammengeklappten Würfel legen, um zu überprüfen, ob die
                                    angezeigten Symbole mit den Flächen des Würfels übereinstimmen.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-end p-[24px_2%] md:p-[24px]">
                            <BFortfahren isValidData={true} onClick={handleSubmit} text="Jetzt starten" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CubeRotationInstruction;

import Link from "next/link";
import Image from "next/image";

const Advertisement = () => {
    return (
        <>
            <div className="mb-[-20px] grid grid-cols-1">
                <div className="col-span-2 p-[24px_21px_24px_24px]">
                    <p className="text-base font-normal text-[#646464]">
                        Bitte besuchen Sie unsere Partner und Sponsoren, die uns dieses Angebot kostenfrei ermöglichen.
                    </p>
                </div>
            </div>
            <div className="border-b border-b-[#D9D9D9] p-[10px_0px] sm:p-[24px_24px_32px_24px]">
                <div className="grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-3">
                    <Link
                        href="https://www.systemica-institut.de"
                        target="_blank"
                        className="flex h-full flex-col items-start transition-all duration-500 hover:bg-[#FFF1DD]"
                    >
                        <div className="m-2">
                            <div className="flex justify-center bg-[#FFF1DD]">
                                <Image
                                    width={285}
                                    height={308}
                                    src="/Assets/Images/Systemica.png"
                                    alt="Systemica"
                                    className="m-auto md:m-0"
                                />
                            </div>
                            <div className="pt-3">
                                <h5 className="mt-[10px] whitespace-pre-wrap text-[20px] font-normal leading-[24px] text-[#282828]">
                                    Psychotherapieausbildung bei Systemica in Ulm, Stuttgart und Karlsruhe.
                                </h5>
                                <h6 className="mt-[10px] text-base font-normal text-[#EA3B4A]">
                                    https://www.systemica-institut.de
                                </h6>
                                <p className="mt-[10px] text-base font-normal text-[#646464]">
                                    Psychotherapieausbildung sowie Fort- und Weiterbildung mit systemisch-integrativem
                                    Fokus in Ulm, Stuttgart und Karlsruhe. Systemica ist eine staatlich anerkannte
                                    Ausbildungsstätte für Psychologische Psychotherapie und Kinder- und
                                    Jugendlichentherapie
                                </p>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </>
    );
};
export default Advertisement;

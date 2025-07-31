import Image from "next/image";

const Team = () => {
    return (
        <div className="bg-[#F8F9FA] md:mt-[40px]">
            <div className="m-auto max-w-[1440px] p-[40px_16px_0px_16px] md:p-[56px_56px_0px_56px]">
                <p className="max-w-[328px] text-3xl font-bold text-[#282828] md:text-[38px] lg:max-w-full">
                    Das Team hinter dem Psy-o-mat®
                </p>
                <div className="flex flex-col justify-between pt-2 md:flex-row 2xl:gap-[20px]">
                    <div className="w-full p-[0px_0px_23px_0px] md:w-[50%] lg:p-[0px_0px_56px_0px]">
                        <p className="text[16px] mt-[12px] max-w-none font-normal text-[#646464] lg:max-w-[600px] 2xl:max-w-[660px]">
                            Der Psy-o-mat® wurde federführend vom Psychologischen Psychotherapeuten Dominik Rotter im
                            Rahmen seiner wissenschaftlichen Tätigkeit in der Abteilung Psychologische Diagnostik und
                            Methodik an der Universität Duisburg-Essen entwickelt.
                        </p>

                        <p className="text[16px] mt-[30px] max-w-none font-normal text-[#646464] lg:max-w-[600px] 2xl:max-w-[660px]">
                            Bei der Itemgenerierung gingen zahlreiche Expert:innenurteile von Psychotherapeut:innen ein.
                            Bei der Auswahl von Expert:innen wurde auf vielfältige Erfahrungshintergründe und
                            unterschiedliche therapeutische Orientierungen und Schulen wertgelegt. Der Psy-o-mat® wird
                            selbstverständlich nach wie vor weiterentwickelt.
                        </p>
                    </div>
                    <div className="mt-[20px] flex w-full items-end justify-between md:w-[50%] md:flex-col md:justify-center lg:mt-0 lg:flex-row 2xl:gap-[26px]">
                        <div className="pb-[34px] md:p-[0px_0px_56px_0px]">
                            <h2 className="text-base font-semibold leading-[24px] text-[#282828] md:text-left lg:text-right">
                                Dominik Rotter, M. Sc.
                            </h2>
                            <h3 className="text-base font-semibold leading-[24px] text-[#EA3B4A] md:whitespace-nowrap md:text-center lg:!text-right">
                                Psychologischer Psychotherapeut
                            </h3>
                        </div>
                        <Image
                            width={184}
                            height={184}
                            src="/public/Assets/Images/User.png"
                            alt="humanDominik"
                            className="w-[184px] !pb-0 sm:w-[227px]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Team;

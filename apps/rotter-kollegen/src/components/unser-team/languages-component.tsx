import ReactCountryFlag from "react-country-flag";

const languageToCountryCode = {
    Deutsch: "DE",
    Englisch: "GB",
    Französisch: "FR",
    Spanisch: "ES",
    Chinesisch: "CN",
    Japanisch: "JP",
    // Add more as needed
};

interface MemberLanguagesProps {
    languages: string[];
}

function MemberLanguages({ languages }: MemberLanguagesProps) {
    return (
        <div className={"flex flex-col gap-5"}>
            <h2 className={"md:text-paragraph text-secondary font-medium"}>Sprachen</h2>
            <div>
                {languages.map((language, index) => {
                    const countryCode = languageToCountryCode[language];
                    return (
                        <p
                            key={index}
                            className={"text-md text-secondary-foreground md:text-paragraph flex items-center gap-2"}
                        >
                            {language}
                            {countryCode && (
                                <ReactCountryFlag countryCode={countryCode} svg className={"w-5"} title={language} />
                            )}
                        </p>
                    );
                })}
            </div>
        </div>
    );
}

export { MemberLanguages };

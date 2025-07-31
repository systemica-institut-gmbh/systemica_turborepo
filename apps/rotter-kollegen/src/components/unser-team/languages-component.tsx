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
        <div className={"flex flex-col"}>
            <h1 className={"text-md text-secondary font-semibold uppercase"}>Sprachen:</h1>
            {languages.map((language, index) => {
                const countryCode = languageToCountryCode[language];
                return (
                    <p key={index} className={"text-md text-secondary flex items-center gap-2"}>
                        {language}
                        {countryCode && (
                            <ReactCountryFlag countryCode={countryCode} svg className={"w-5"} title={language} />
                        )}
                    </p>
                );
            })}
        </div>
    );
}

export { MemberLanguages };

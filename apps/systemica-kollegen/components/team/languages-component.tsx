import ReactCountryFlag from "react-country-flag";
import { Heading, Text } from "@/utils/typography";

const languageToCountryCode = {
    Deutsch: "DE",
    Englisch: "GB",
    Französisch: "FR",
    Spanisch: "ES",
    Chinesisch: "CN",
    Japanisch: "JP",
};

interface MemberLanguagesProps {
    languages: string[];
}

function MemberLanguages({ languages }: MemberLanguagesProps) {
    return (
        <div className={"flex flex-col gap-4"}>
            <Heading level="h3" className={"text-primary-text"}>
                Sprachen
            </Heading>
            <div className="space-y-1">
                {languages.map((language, index) => {
                    const countryCode = languageToCountryCode[language];
                    return (
                        <Text
                            key={index}
                            variant="body"
                            className={"flex items-center gap-2 text-primary-text"}
                        >
                            {language}
                            {countryCode && (
                                <ReactCountryFlag countryCode={countryCode} svg className={"w-5"} title={language} />
                            )}
                        </Text>
                    );
                })}
            </div>
        </div>
    );
}

export { MemberLanguages };

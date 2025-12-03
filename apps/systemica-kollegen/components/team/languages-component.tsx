import ReactCountryFlag from "react-country-flag";
import { Heading, Text } from "@/components/ui/typography";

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
        <div className={"flex flex-col gap-5"}>
            <Text variant="lead" weight="bold" className={"text-primary-text font-serif"}>
                Sprachen
            </Text>
            <div>
                {languages.map((language, index) => {
                    const countryCode = languageToCountryCode[language];
                    return (
                        <Text
                            key={index}
                            variant="body"
                            className={"flex items-center gap-2"}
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

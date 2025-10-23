export interface ContentSection {
    title: string;
    content: Array<{
        type: "text" | "list";
        text?: string;
        listItems?: string[];
    }>;
}

export interface ServiceData {
    title: string;
    description: string;
    sections: ContentSection[];
    banner?: {
        title: string;
        subtitle?: string;
        description: string;
        buttonText: string;
        buttonUrl: string;
    };
}

export const services: Record<string, ServiceData> = {
    beratung: {
        title: "Beratung",
        description: "Psychologische Beratung in {locationName}",
        sections: [
            {
                title: "Beratung {locationName}: Was ist eine psychologische Beratung?",
                content: [
                    {
                        type: "text",
                        text: "Psychologische Beratung ist ein professionelles Unterstützungsangebot von Psycholog:innen und Psychotherapeut:innen durch unsere Beratung {locationName} für Menschen, die sich in belastenden Lebenssituationen befinden oder vor gegenwärtig unlösbaren Herausforderungen stehen, ohne dass eine behandlungsrelevante psychische Störung vorliegt.",
                    },
                    {
                        type: "text",
                        text: "Sie zielt darauf, das allgemeine und psychische Wohlbefinden zu fördern, die Lebensqualität zu verbessern und Lösungsstrategien für Beratende zu entwickeln.",
                    },
                    {
                        type: "text",
                        text: "Im Rahmen der Beratung werden persönliche Anliegen wie Probleme in Paarbeziehungen, begleitende Ängste im Beruf, Entscheidungskonflikte oder Stressbewältigung thematisiert. Dabei steht die Aktivierung eigener Ressourcen und die Förderung der Selbstreflexion im Mittelpunkt.",
                    },
                    {
                        type: "text",
                        text: "Psychologische Beratung ist keine heilkundliche Psychotherapie und ersetzt diese nicht. Sie ist vielmehr eine vorbeugende Präventivmaßnahme zur Unterstützung in schwierigen Lebensphasen.",
                    },
                    {
                        type: "text",
                        text: "Die Beratung {locationName} erfolgt in einem vertraulich und geschützt und unter Schweigepflicht. Sie kann sowohl im Einzel- als auch im Gruppensetting stattfinden und ist in der Regel zeitlich begrenzt.",
                    },
                    {
                        type: "text",
                        text: "Psychologische Beratung bietet somit eine adäquate Hilfe zur Selbsthilfe und unterstützt dabei, neue Perspektiven zu gewinnen und gestärkt aus psychosozialen Krisen hervorzugehen.",
                    },
                ],
            },
            {
                title: "Beratung {locationName}: Was ist der Unterschied zwischen Beratung und Coaching",
                content: [
                    {
                        type: "text",
                        text: "Coaching und psychologische Beratung sind beides Klient:innen unterstützende Angebote, unterscheiden sich jedoch in Zielsetzung, Methodik und Anwendungsbereich.",
                    },
                    {
                        type: "text",
                        text: "Coaching ist zukunftsorientiert und fokussiert sich auf die Entwicklung von Individualpotentialen sowie das Erreichen konkreter Ziele. Der Coach begleitet den Coachee dabei, für sich Lösungen zu erarbeiten, ohne ihm oder ihr direkte Ratschläge zu geben.",
                    },
                    {
                        type: "text",
                        text: "Typische Themen im Coaching sind die berufliche Karriere, Entscheidungsfindungen oder das persönliche Wachstum.",
                    },
                    {
                        type: "text",
                        text: "Psychologische Beratung in der Beratung {locationName} hingegen richtet sich an Personen, die sich in belastenden Lebenssituationen befinden, jedoch keine psychische Erkrankung im klinischen Sinne aufweisen. Sie bietet Unterstützung im Umgang mit Krisen, Konflikten oder Entscheidungsproblemen und kann sowohl gegenwarts- als auch vergangenheitsorientiert sein.",
                    },
                    {
                        type: "text",
                        text: "Im Gegensatz zum Coaching kann die Beratung auch Elemente der Fachberatung enthalten, das heißt, dass Berater:innen ihr Expertenwissen auf Nachfrage mit einbringen.",
                    },
                ],
            },
            {
                title: "Beratung {locationName}: Was ist der Unterschied zwischen psychologischer Beratung und Psychotherapie?",
                content: [
                    {
                        type: "text",
                        text: "Psychotherapie und psychologische Beratung unterscheiden sich in Zielsetzung, rechtlichem Rahmen und Anwendungsbereich bei der Beratung {locationName}.",
                    },
                    {
                        type: "text",
                        text: "Psychotherapie ist eine heilkundliche Behandlung für Störungen mit Krankheitswert, wie z. B. stimmungsbezogene Störungen oder psychosomatische Beschwerden. Sie darf nur von approbierten Psychotherapeut:innen durchgeführt werden und steht gesetzlich und privat versicherten Patient:innen gleichermaßen zu.",
                    },
                    {
                        type: "text",
                        text: "Psychologische Beratung hingegen richtet sich an Menschen ohne psychischen Krankheitswert, die Unterstützung bei konkret beschreibbaren Lebensproblemen oder Entscheidungssituationen suchen, etwa bei Beziehungsthemen, beruflichen Schwierigkeiten oder persönlichen Krisen.",
                    },
                    {
                        type: "text",
                        text: "Beratung ist lösungsorientiert, meist kurzfristig angelegt und darf keine psychischen Symptome behandeln. Die Wahl zwischen Psychotherapie und Beratung hängt von der individuellen Situation ab: Liegt eine psychische Erkrankung vor, ist Psychotherapie angezeigt; bei Alltagsproblemen kann eine psychologische Beratung bei der Beratung {locationName} Hilfe schaffen.",
                    },
                ],
            },
            {
                title: "Beratung {locationName}: Formen von psychologischer Beratung",
                content: [
                    {
                        type: "text",
                        text: "Psychologische Beratung kennt viele Kontexte, die je nach Lebenssituation und Anliegen individuell an die beratende Person angepasst werden können. Zu den häufigsten zählen:",
                    },
                    {
                        type: "list",
                        listItems: [
                            "Einzelberatung: Fokus auf persönliche Themen wie zu treffende Entscheidungen, Stärkung des Selbstwerts oder Unterstützung bei Bewältigung von Stress.",
                            "Paarberatung: Als Unterstützung bei Kommunikationsschwierigkeiten, wiederkehrendem Streit oder Beziehungsfragen.",
                            "Familienberatung: Als Hilfe für Familien, die sich in immer den gleichen Schwierigkeiten wiederfinden",
                            "Berufs- und Karriereberatung: Als Begleitung bei beruflichen Veränderungen, Konflikten am Arbeitsplatz oder der zukünftigen Karriereplanung.",
                            "Online-Beratung: Bietet ortsunabhängige Unterstützung über digitale Kanäle wie Videochat oder E-Mail.",
                        ],
                    },
                    {
                        type: "text",
                        text: "Jede dieser Beratungsformen der Beratung {locationName} zielt darauf ab, die Ressourcen der beratenden Person zu stärken und neue Perspektiven zu eröffnen. Die Auswahl der passenden Form hängt von den spezifischen Bedürfnissen und Zielen der Ratsuchenden ab.",
                    },
                ],
            },
            {
                title: "Beratung {locationName}: Warum eine Psycholog:in oder eine Psychotherapeut:in?",
                content: [
                    {
                        type: "text",
                        text: "Psychologische Psychotherapeut:innen sind besonders qualifiziert für psychologische Beratung, da sie über ein abgeschlossenes Psychologiestudium mit anschließender mehrjähriger staatlich anerkannte Psychotherapieausbildung verfügen. Diese umfassende Qualifikation ermöglicht es ihnen, komplexe psychische Prozesse zu verstehen und individuell auf die Bedürfnisse ihrer Klient:innen einzugehen.",
                    },
                    {
                        type: "text",
                        text: "Im Rahmen der Beratung können sie auf ein breites Spektrum wissenschaftlich fundierter Methoden in der Gesprächsführung zurückgreifen, um Menschen in herausfordernden Lebenssituationen zu unterstützen. Dabei steht bei der Beratung {locationName} nicht die Behandlung einer psychischen Erkrankung im Vordergrund, sondern die Förderung von Selbstreflexion, die Aktivierung von Ressourcen und das Entwickeln neuer sinnstiftender Perspektiven.",
                    },
                    {
                        type: "text",
                        text: "Die Kombination aus profundem Fachwissen und praktischer Erfahrung macht Psychotherapeut:innen zu besonders kompetenten Ansprechpartner:innen für psychologische Beratung. Sie bieten einen geschützten Raum, in dem Klient:innen ihre Anliegen offen besprechen und neue Lösungen erarbeiten können.",
                    },
                ],
            },
            {
                title: "Beratung {locationName}: Ablauf, Terminvereinbarung und Qualifikation",
                content: [
                    {
                        type: "text",
                        text: "Der Ablauf einer psychologischen Beratung beginnt bei der Beratung {locationName} mit einem Erstgespräch zum Kennenlernen, in dem Ihre Anliegen, Wünsche, Erwartungen und Ziele besprochen werden. Dieses Kennenlerngespräch dient dazu, eine vertrauensvolle Basis zu schaffen und zu klären, ob die Beratung Ihren Bedürfnissen und Anforderungen entspricht.",
                    },
                    {
                        type: "text",
                        text: "Termine können Sie telefonisch, per E-Mail oder über unser Kontaktformular vereinbaren. Die psychologischen Beratungen können sowohl persönlich als auch online stattfinden, je nachdem, was für Sie am besten passt.",
                    },
                    {
                        type: "text",
                        text: "Die Berater:innen unserer Beratung {locationName} verfügen über ein Psychologiestudium mit psychotherapeutischer Qualifikation und damit über eine Vielzahl an verschiedenen Gesprächstechniken und -methoden. Durch kontinuierliche Fortbildungen stellen wir sicher, dass unsere Beratung stets auf dem neuesten wissenschaftlichen Stand ist. Unser Ziel ist es, Sie fachkundig und einfühlsam bei der Bewältigung Ihrer Herausforderungen zu unterstützen.",
                    },
                ],
            },
        ],
        banner: {
            title: "Beratung in Ulm, Stuttgart und Karlsruhe",
            subtitle: "Beratung gemeinsam gestalten",
            description:
                "Unser Team aus Psycholog:innen und Psychotherapeut:innen bietet passgenaue und individuell auf Sie zugeschnittene psychologische Beratung.",
            buttonText: "Zur Terminvereinbarung",
            buttonUrl: "/terminvereinbarung",
        },
    },

    psychologe: {
        title: "Psychologe",
        description: "Psychologische Betreuung in {locationName}",
        sections: [
            {
                title: "Praxis für Psychologe {locationName}",
                content: [
                    {
                        type: "text",
                        text: "Wenn Sie auf der Suche nach professioneller psychologischer Begleitung in {locationName} sind, heißen wir Sie in unserer Praxis für Psychologe {locationName} herzlich willkommen. Unser Angebot richtet sich an privat versicherte Personen sowie Selbstzahler:innen.",
                    },
                    {
                        type: "text",
                        text: "In der Regel übernehmen private Krankenversicherungen und die Beihilfe von Bund und Ländern die Kosten für eine psychotherapeutische Behandlung bei Rotter & Kolleg:innen vollständig. Bitte beachten Sie jedoch, dass die Erstattungsmodalitäten je nach individuellem Versicherungstarif variieren können. Wir empfehlen daher, sich vorab bei Ihrer Versicherung über die genauen Konditionen zu informieren.",
                    },
                    {
                        type: "text",
                        text: "Unser Leistungsspektrum umfasst Einzel- und Gruppentherapien sowie Beratungs- und Therapieangebote für Familien und Paare. Unser Team besteht aus approbierten Psychotherapeut:innen mit langjähriger Erfahrung in sowohl stationären als auch ambulanten Settings. Für die Inanspruchnahme unserer Leistungen ist keine ärztliche Überweisung erforderlich.",
                    },
                ],
            },
            {
                title: "Psychologe {locationName}: Bei welchen Beschwerden?",
                content: [
                    {
                        type: "text",
                        text: "Psychotherapie bietet vielfältige Möglichkeiten, um psychische Belastungen zu bewältigen und das seelische Wohlbefinden zu stärken. In unserer Praxis für Psychologe {locationName} können wir Ihnen bei folgenden Beschwerden entsprechend weiterhelfen:",
                    },
                    {
                        type: "list",
                        listItems: [
                            "Stimmungsbezogene Erkrankungen: Dazu zählen depressive Verstimmungen, manische Episoden und bipolare affektive Störungen, die durch wechselhafte Stimmungslagen gekennzeichnet sind.",
                            "Verarbeitung von Trauer und Verlust: Begleitung bei anhaltender Trauer, Verlustbewältigung und Schwierigkeiten im Umgang mit einschneidenden Lebensereignissen.",
                            "Angststörungen und Phobien: Behandlung von generalisierten Angstzuständen, Panikattacken und spezifischen Phobien, wie z. B. soziale Ängste oder Platzangst.",
                            "Zwangserkrankungen: Hilfe bei zwanghaften Gedanken und Handlungen, auch bekannt als Zwangsstörungen oder anankastische Neurosen.",
                            "Erschöpfungszustände und Burnout-Syndrom: Unterstützung bei chronischer Müdigkeit, emotionaler Erschöpfung und stressbedingten Belastungen.",
                            "Essstörungen in der Praxis für Psychologe {locationName}: Therapie bei Magersucht (Anorexie), Ess-Brech-Sucht (Bulimie), Binge-Eating-Störung und anderen gestörten Essverhalten.",
                            "Abhängigkeitserkrankungen: Behandlung von substanzgebundenen Abhängigkeiten (z. B. Alkohol, Drogen) und verhaltensbezogenen Süchten (z. B. Spielsucht, Internetsucht).",
                            "Posttraumatische Belastungsreaktionen: Begleitung nach traumatischen Erlebnissen, wie Unfällen, Gewalterfahrungen oder anderen belastenden Ereignissen.",
                            "Schlafstörungen: Hilfe bei Ein- und Durchschlafproblemen, Insomnie und anderen Schlafbeeinträchtigungen.",
                            "Sexuelle Funktionsstörungen: Beratung und Therapie bei Libidoverlust, Erektionsstörungen, Orgasmusstörungen und anderen sexuellen Problemen.",
                            "Persönlichkeitsstörungen: Unterstützung bei Borderline, Narzissmus oder antisozialer Persönlichkeitsstörung und anderen interaktionellen Schwierigkeiten.",
                        ],
                    },
                ],
            },
            {
                title: "Psychotherapeutische Verfahren und Methoden in der Praxis für Psychologe {locationName}",
                content: [
                    {
                        type: "text",
                        text: "In unserer Praxis für Psychologe {locationName} bieten wir ein integratives Behandlungskonzept, das auf wissenschaftlich fundierten Methoden basiert. Unser erfahrenes Therapeutenteam ist spezialisiert auf verschiedene anerkannte psychotherapeutische Verfahren, darunter kognitive Verhaltenstherapie, systemische Therapie, Hypnotherapie, EMDR (Eye Movement Desensitization and Reprocessing) und Schematherapie.",
                    },
                    {
                        type: "text",
                        text: "Die kognitive Verhaltenstherapie konzentriert sich darauf, belastende Denkmuster und Verhaltensweisen zu identifizieren und durch hilfreichere Alternativen zu ersetzen. Gemeinsam mit Ihnen entwickeln wir ein individuelles Erklärungsmodell für Ihre Symptome. Methoden wie kognitive Umstrukturierung, Expositionsübungen und Rollenspiele unterstützen Sie dabei, neue Bewältigungsstrategien zu erlernen und im Alltag anzuwenden.",
                    },
                    {
                        type: "text",
                        text: "Die systemische Therapie in der Praxis für Psychologe {locationName} betrachtet psychische Symptome im Kontext sozialer Beziehungen und Interaktionen. Wir analysieren gemeinsam mit Ihnen, wie Ihr Umfeld und Ihre Beziehungen Einfluss auf Ihr Erleben und Verhalten nehmen. Dabei nutzen wir Techniken wie die Externalisierung on Problemen, das Arbeiten mit dem Systembrett und die Einbeziehung relevanter Bezugspersonen, um neue Perspektiven und Lösungswege zu eröffnen.",
                    },
                    {
                        type: "text",
                        text: "Die Hypnotherapie in der Praxis für Psychologe {locationName} nutzt gezielte Suggestionen, um einen entspannten Trancezustand herbeizuführen, in dem die Aufmerksamkeit nach innen gerichtet ist. Dies erleichtert den Zugang zu unbewussten Ressourcen und kann helfen, Ängste zu reduzieren, Schmerzen zu lindern, Verhaltensänderungen zu fördern und das psychische Wohlbefinden zu steigern. Während der Hypnotherapie bleiben Sie stets bei Bewusstsein und behalten die Kontrolle über sich selbst.",
                    },
                    {
                        type: "text",
                        text: "EMDR ist eine strukturierte Psychotherapiemethode, die insbesondere bei der Verarbeitung traumatischer Erlebnisse eingesetzt wird. Durch gezielte bilaterale Stimulation, wie z. B. geführte Augenbewegungen, wird die Verarbeitung belastender Erinnerungen unterstützt. Diese Methode kann helfen, die emotionale Belastung durch traumatische Erfahrungen zu reduzieren und die psychische Stabilität zu fördern.",
                    },
                    {
                        type: "text",
                        text: "Die Schematherapie in der Praxis für Psychologe {locationName} ist eine Kombination aus der kognitiven Verhaltenstherapie, der Bindungstheorie, der  Gestalttherapie und der psychoanalytischen Therapie. Sie wurde entwickelt, um tief verwurzelte, dysfunktionale Schemata zu identifizieren und zu modifizieren, die oft in der Kindheit durch unerfüllte oder verletzte emotionale Grundbedürfnisse entstanden sind. Ziel ist es, diese Schemata zu erkennen, einzuordnen und durch weniger problemaufrechterhaltende Denk- und Verhaltensweisen zu ersetzen, um das eigene Wohlbefinden zu verbessern.",
                    },
                    {
                        type: "text",
                        text: "Unsere psychologische Praxis bietet Ihnen eine auf Sie zugeschnittene psychotherapeutische Betreuung, die auf Ihre persönlichen Bedürfnisse und Lebensumstände abgestimmt ist. Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
                    },
                ],
            },
            {
                title: "Wie werde ich in der Praxis für Psychologe {locationName} aufgenommen?",
                content: [
                    {
                        type: "text",
                        text: "Falls Sie eine Behandlung in unserer Praxis für Psychologe {locationName} als Neupatient:in wünschen, können Sie die Patient:innenaufnahme entweder über das Kontaktformular oder telefonisch machen. Unsere Psychotherapeut:innen melden sich zeitnah bei Ihnen, um mit Ihnen einen Termin abzusprechen und zu vereinbaren.",
                    },
                    {
                        type: "text",
                        text: "Nach erfolgreicher Terminvereinbarung werden wir zunächst probatorische Sitzungen machen. Das Ziel der Probatorik ist die Anamnese und Testdiagnostik der Entwicklung Ihrer Symptomatik, damit Ihre behandelnde Psychotherapeut:in weitere Impulse für die Behandlung erhält. In den ersten Sitzungen Ihrer Psychotherapie haben Sie die Gelegenheit, herauszufinden, ob eine vertrauensvolle Zusammenarbeit mit Ihrer Psychotherapeut:in möglich ist.",
                    },
                    {
                        type: "text",
                        text: "In der Regel übernehmen private Krankenversicherungen und die Beihilfe die Kosten für die Probatorik sowie für anschließend 24 weitere Sitzungen ohne vorherige Genehmigung. Bitte beachten Sie jedoch, dass die genauen Bedingungen je nach Ihrem individuellen Versicherungstarif variieren können. Die psychotherapeutischen Sitzungen dauern jeweils etwa 50 Minuten und finden in der Regel einmal pro Woche statt.",
                    },
                ],
            },
        ],
        banner: {
            title: "Rotter & Kolleg:innen - Psychotherapeutische Privatpraxis in Ulm, Stuttgart & Karlsruhe",
            subtitle: "Psychotherapie, Beratung und Coaching gemeinsam gestalten",
            description:
                "Unser Behandlungsteam aus Psychotherapeut:innen bietet Privatversicherten und Selbstzahler: innen schnelle Hilfe und Unterstützung.",
            buttonText: "Zur Terminvereinbarung",
            buttonUrl: "/terminvereinbarung",
        },
    },

    coach: {
        title: "Coach",
        description: "Coaching in {locationName}",
        sections: [
            {
                title: "Coach {locationName}: Was ist ein Coaching?",
                content: [
                    {
                        type: "text",
                        text: "Als Coaching bezeichnet man einen individuell abgestimmten und strukturierten Prozess, bei dem der Coach {locationName} Andere dabei unterstützt, persönliche oder berufliche Herausforderungen zu bewältigen und ihre Ziele zu erreichen.",
                    },
                    {
                        type: "text",
                        text: "Coach und Coachee haben dabei eine vertrauensvolle Beziehung, damit der Coach durch gezielte Fragen und Methoden beim Coachee Ressourcen und Kraftquellen aktivierten kann, sodass dieser sich befähigt fühlt eigene Lösungen zu entwickeln und Entscheidungen zu treffen. Coaching fokussiert daher die Förderung von Selbstreflektion, Selbstwirksamkeit und Eigenstärke.",
                    },
                    {
                        type: "text",
                        text: "Üblicherweise findet ein Coaching in verschiedenen Lebensbereichen, etwa im Beruf, bei persönlichen Krisen oder der Weiter- und Neuentwicklung von Fähigkeiten Anwendung. Im Gegensatz zu einer Beratung oder einer Psychotherapie gibt der Coach keine direkten Lösungen vor, sondern begleitet Klient:innen lediglich dabei, eigene Wege zu finden und zu verfolgen.",
                    },
                    {
                        type: "text",
                        text: "Der Coaching-Prozess folgt dabei meist einem strukturierten Prozess: zu Beginn steht das Erstgespräch, in welche Ziele definiert werden, dann die Arbeitsphase und dann die Abschluss- und Evaluationsphase. Qualifizierte Coaches verfügen über mehrjährige zertifizierte Aus- und Weiterbildungen, was eine professionelle und zielgerichtete Begleitung gewährleistet. So unterstützt unser Coach {locationName} effektiv bei der persönlichen und beruflichen Weiterentwicklung.",
                    },
                ],
            },
            {
                title: "Coach {locationName}: Formen von Coaching",
                content: [
                    {
                        type: "text",
                        text: "Coaching viele Themenfelder adressieren, sodass sich Ziele und Kontext durch den Coach {locationName} unterscheiden können.",
                    },
                    {
                        type: "text",
                        text: "Im Kontext Beruf unterstützt Business-Coaching vor allem Führungskräfte und Leitungspersonen oder Teams bei der Entwicklung von Strategien und der Verbesserung von ungünstig empfundenen Arbeitsprozessen. Karriere-Coaching hilft Einzelpersonen, berufliche Ziele für sich zu definieren und Karrierewege zu operationalisieren.",
                    },
                    {
                        type: "text",
                        text: "Life-Coaching konzentriert sich auf die persönliche Entwicklung und das Verfolgen eigener Lebensziele durch Coachees, während Gesundheits-Coaching auf die Förderung von Gesundheit, Wohlbefinden und Lebenszufriedenheit abzielt.",
                    },
                    {
                        type: "text",
                        text: "Systemisches Coaching betrachtet den Coachee im Kontext seiner sozialen Beziehungen, wie beispielsweise dem Paar oder der Familie. Weitere spezialisierte Formen sind unter anderem Mental-Coaching zur Stärkung der mentalen Leistungsfähigkeit und Konflikt-Coaching zur Lösung von Spannungen in zwischenmenschlichen Beziehungen. Die Wahl des passenden Formats für ein Coaching hängt von den individuellen Bedürfnissen und Zielen ab, die Coachees mitbringen.",
                    },
                ],
            },
            {
                title: "Coach {locationName}: Wobei kann ein Coaching helfen?",
                content: [
                    {
                        type: "text",
                        text: "Coaching ist bei Entscheidungsfindungen, Konflikten, Stressreduktion, Karriereplanung und der Entwicklung von Führungskompetenzen hilfreich. Typische Anliegen im Zuge eines Coachings bei unserem Coach {locationName} sind wachsende Unzufriedenheit im Job, Ängste und Unsicherheit Veränderungen anzugehen oder das Bedürfnis das persönliche Wachstum zu fördern.",
                    },
                    {
                        type: "text",
                        text: "Im Coachingprozess reflektieren Klient:innen ihre Ausgangssituation, entdecken neue Möglichkeitsräume und entwickeln selbstständig Lösungen. Durch gezielte Fragen und Methoden fördert der Coach Selbstreflektion, stärkt die Selbstverantwortung und aktiviert vorhandene Kraftquellen.",
                    },
                    {
                        type: "text",
                        text: "Dies führt zu mehr Klarheit, Motivation und Handlungskompetenz, wodurch nachhaltige Veränderungen ermöglicht werden. Coaching wirkt somit als Triebmotor für die eigene Entwicklung und das erreichen von Zielen außerhalb des Gesundheitssystems.",
                    },
                ],
            },
            {
                title: "Coach {locationName}: Warum eine Psycholog:in oder eine Psychotherapeut:in?",
                content: [
                    {
                        type: "text",
                        text: "Eine Psycholog:in oder Psychotherapeut:in ist besonders fürs Coaching geeignet, da sie den Goldstandard in der Ausbildung in Gesprächsführung mit bringt. Durch unsere psychologisch-psychotherapeutische Aus- und Weiterbildung verfügen wir über diagnostische Fähigkeiten, um Bedürfnisse von Coachees präzise zu erfassen und angemessene Interventionen auszuwählen.",
                    },
                    {
                        type: "text",
                        text: "Unsere Erfahrungen und therapeutische Techniken fördern eine tiefgehende Reflektion und nachhaltige Verhaltensänderungen. Zusätzlich ist unser klinisch ausgebildeter Coach {locationName} in der Lage im Notfall bedarfsgerechte therapeutische Unterstützung und eine psychotherapeutische Behandlung anzubieten.",
                    },
                    {
                        type: "text",
                        text: "Die Kombination aus klinischer Ausbildung und praktischer Erfahrung ermöglicht es Psycholog:innen und Psychotherapeut:innen, Coaching-Prozesse effektiv und wirksam zu gestalten.",
                    },
                ],
            },
            {
                title: "Coach {locationName}: Ablauf, Terminvereinbarung und Qualifikation",
                content: [
                    {
                        type: "text",
                        text: "Ein Coaching durch unseren Coach {locationName} bei Rotter & Kolleg:innen beginnt mit einem ersten Kennenlerngespräch, in dem Anlass, Anliegen, Auftrag und Ziele besprochen werden. Das Erstgespräch dient dazu, Vertrauen aufzubauen und zu prüfen, ob eine wechselseitige Zusammenarbeit möglich und gewünscht ist.",
                    },
                    {
                        type: "text",
                        text: "Anschließend vereinbaren wir individuelle Coaching-Sitzungen, die in der Regel etwa 50 Minuten dauern und meist in mehrwöchigem Abstand stattfinden. Die Terminvereinbarung erfolgt unkompliziert per E-Mail oder Telefon.",
                    },
                    {
                        type: "text",
                        text: "Unsere psychologischen Coaches verfügen über fundierte Ausbildungen als Psychologische Psychotherapeut:innen, was eine wissenschaftliche und exzellente Begleitung gewährleistet. So unterstützen wir Sie effektiv bei Ihrer persönlichen oder beruflichen Weiterentwicklung.",
                    },
                    {
                        type: "text",
                        text: "Ein qualifizierter Coach {locationName} kann Sie dabei unterstützen, Klarheit zu gewinnen, Ziele zu erreichen und persönliche sowie berufliche Herausforderungen zu meistern.",
                    },
                ],
            },
        ],
        banner: {
            title: "Rotter & Kolleg:innen - Coaching in Ulm, Stuttgart & Karlsruhe",
            subtitle: "Coaching gemeinsam gestalten",
            description:
                "Unser Team aus Psycholog:innen und Psychotherapeut:innen bietet passgenaue und individuell auf Sie zugeschnittene Coachings.",
            buttonText: "Zur Terminvereinbarung",
            buttonUrl: "/terminvereinbarung",
        },
    },

    "psychotherapie-privat": {
        title: "Psychotherapie Privat",
        description: "Private Psychotherapie in {locationName}",
        sections: [
            {
                title: "Praxis für Psychotherapie {locationName} Privat",
                content: [
                    {
                        type: "text",
                        text: "Sie interessieren sich für eine private Psychotherapie in {locationName}? Unsere Praxis Rotter & Kolleg:innen für Psychotherapie {locationName} Privat bietet Ihnen als privat versicherte:r Patient:in oder Selbstzahler:in ein umfassendes therapeutisches Angebot. In der Regel übernehmen private Krankenversicherungen sowie die Beihilfe von Bund und Ländern die Kosten einer psychotherapeutischen Behandlung vollständig und problemlos.",
                    },
                    {
                        type: "text",
                        text: "Bitte beachten Sie jedoch, dass die Kostenübernahme je nach individuellem Versicherungstarif variieren kann. Unser Leistungsspektrum umfasst Einzel- und Gruppenpsychotherapie sowie beratende und therapeutische Angebote für Familien und Paare.",
                    },
                    {
                        type: "text",
                        text: "Unser Team besteht aus approbierten Psychotherapeut:innen mit langjähriger Erfahrung in ambulanten und stationären Setting. Für die Inanspruchnahme unserer Leistungen ist keine ärztliche Überweisung erforderlich. Gerne stehen wir Ihnen für weitere Informationen oder zur Terminvereinbarung zur Verfügung.",
                    },
                ],
            },
            {
                title: "Bei welchen Beschwerden in die Praxis für Psychotherapie {locationName} Privat?",
                content: [
                    {
                        type: "text",
                        text: "Psychotherapie kann bei allen psychischen Störungen mit Krankheitswert hilfreich sein. In unserer Praxis für Psychotherapie {locationName} Privat können wir Ihnen unteranderem bei den folgenden Symptomen helfen:",
                    },
                    {
                        type: "list",
                        listItems: [
                            "Depressives und manisches Erleben und Verhalten",
                            "Trauerbezogenes Erleben und Verhalten",
                            "Angst-, Sorgen- und Panikerleben",
                            "Zwangserleben und -verhalten",
                            "Erschöpfungs- und burnoutbezogenes Erleben und Verhalten",
                            "Anorektisches und bulimisches Erleben und Verhalten",
                            "Suchtbezogenes Erleben und Verhalten",
                            "Traumabezogenes Erleben und Verhalten",
                            "Schlafgestörtes Erleben und Verhalten",
                            "Sexuelle Funktionsstörungen",
                            "Interaktionell schwieriges Erleben und Verhalten",
                        ],
                    },
                ],
            },
            {
                title: "Psychotherapeutische Verfahren und Methoden in der Praxis für Psychotherapie {locationName} Privat",
                content: [
                    {
                        type: "text",
                        text: "In unserer Praxis für Psychotherapie {locationName} Privat setzen wir auf wissenschaftlich fundierte Verfahren in einem integrativen Ansatz. Unser erfahrenes Team aus approbierten Psychotherapeut:innen verfügt über umfassende Kenntnisse in Verhaltenstherapie, Systemischer Therapie, Hypnotherapie und Schematherapie.",
                    },
                    {
                        type: "text",
                        text: "Die Verhaltenstherapie basiert auf der Annahme, dass psychische Beschwerden durch erlernte Denkmuster und Verhaltensweisen entstehen und aufrechterhalten werden. In der kognitiven Verhaltenstherapie arbeiten wir gemeinsam daran, dysfunktionale Gedanken und Verhaltensweisen zu identifizieren und durch hilfreichere Alternativen zu ersetzen. Methoden wie kognitive Umstrukturierung, Expositionsübungen und Rollenspiele helfen dabei, neue Bewältigungsstrategien zu entwickeln und im Alltag motiviert anzuwenden.",
                    },
                    {
                        type: "text",
                        text: "Die Systemische Therapie in der Praxis für Psychotherapie {locationName} Privat betrachtet psychische Symptome im Kontext sozialer Beziehungen und Interaktionen. Wir analysieren gemeinsam mit Ihnen, wie Ihr Umfeld und Ihre Beziehungen Einfluss auf Ihr Erleben und Verhalten nehmen. Dabei nutzen wir Techniken wie die Externalisierung von Problemen, das Arbeiten mit dem Systembrett und die Einbeziehung relevanter Bezugspersonen, um neue Perspektiven und Lösungswege zu eröffnen.",
                    },
                    {
                        type: "text",
                        text: "Die Hypnotherapie ist ein anerkanntes psychotherapeutisches Verfahren, bei dem durch gezielte Suggestionen ein Zustand tiefer Entspannung – die sogenannte Trance – herbeigeführt wird. In diesem Zustand ist die Aufmerksamkeit nach innen gerichtet, wodurch der Zugang zu unbewussten Ressourcen, Stärken und inneren Abwehrkräften erleichtert wird. Hypnotherapie kann helfen, Ängste zu reduzieren, Schmerzen zu lindern, Verhaltensänderungen zu fördern und das psychische Wohlbefinden zu steigern. Dabei bleiben Sie stets bei Bewusstsein und behalten die Kontrolle über sich selbst.",
                    },
                    {
                        type: "text",
                        text: "Die Schematherapie in der Praxis für Psychotherapie {locationName} Privat ist ein integratives psychotherapeutisches Verfahren, das Elemente der kognitiven Verhaltenstherapie und der Psychoanalyse mit Inputs aus der Bindungsforschung kombiniert. Sie wurde entwickelt, um tief verwurzelte, dysfunktionale Muster, die Schemata genannt werden, zu identifizieren und zu modifizieren. Diese Schemata entstehen oft, wenn zentrale Grundbedürfnisse in der Kindheit unerfüllt geblieben sind. Ziel der Therapie ist es, diese Muster zu erkennen, zu verstehen und durch passendere Denk- und Verhaltensweisen zu ersetzen, um das emotionale Wohlbefinden zu verbessern.",
                    },
                    {
                        type: "text",
                        text: "Unsere Praxis für Psychotherapie {locationName} privat bietet Ihnen eine individuelle und ganzheitliche psychotherapeutische Betreuung, die auf Ihre persönlichen Bedürfnisse und Lebensumstände abgestimmt ist. Für weitere Informationen oder zur Terminvereinbarung stehen wir Ihnen gerne zur Verfügung.",
                    },
                ],
            },
            {
                title: "Wie werde ich in der Praxis für Psychotherapie {locationName} Privat aufgenommen?",
                content: [
                    {
                        type: "text",
                        text: "Wenn Sie eine ambulante systemische Psychotherapie in unserer Praxis für Psychotherapie {locationName} Privat beginnen möchten, können Sie sich unkompliziert über unser Kontaktformular oder telefonisch anmelden. Nach Ihrer Kontaktaufnahme bieten wir Ihnen zeitnah einen Termin bei einem unserer erfahrenen Psychotherapeut:innen an.",
                    },
                    {
                        type: "text",
                        text: "Die ersten Sitzungen dienen dem gegenseitigen Kennenlernen und der diagnostischen Einschätzung. In dieser Phase, auch als probatorische Sitzungen bezeichnet, werden Ihre Anliegen und Symptome besprochen, um gemeinsam ein Verständnis für Ihre Situation zu entwickeln und einen individuellen Behandlungsplan zu erstellen. Zudem haben Sie die Möglichkeit zu prüfen, ob eine vertrauensvolle therapeutische Beziehung entsteht, die für den weiteren Verlauf der Therapie entscheidend ist.",
                    },
                    {
                        type: "text",
                        text: "In der Regel übernehmen private Krankenversicherungen sowie die Beihilfe die Kosten für die probatorischen Sitzungen und die anschließende Kurzzeittherapie (bis zu 24 Sitzungen) ohne vorherige Genehmigung. Bitte beachten Sie jedoch, dass die genauen Bedingungen je nach Ihrem individuellen Versicherungstarif variieren können. Die psychotherapeutischen Sitzungen dauern jeweils etwa 50 Minuten und finden in der Regel einmal pro Woche statt. Für weitere Informationen oder zur Terminvereinbarung in der Praxis für Psychotherapie {locationName} Privat stehen wir Ihnen gerne zur Verfügung.",
                    },
                ],
            },
        ],
        banner: {
            title: "Rotter & Kolleg:innen - Psychotherapeutische Privatpraxis in Ulm, Stuttgart & Karlsruhe",
            subtitle: "Psychotherapie, Beratung und Coaching gemeinsam gestalten",
            description:
                "Unser Behandlungsteam aus Psychotherapeut:innen bietet Privatversicherten und Selbstzahler: innen schnelle Hilfe und Unterstützung.",
            buttonText: "Zur Terminvereinbarung",
            buttonUrl: "/terminvereinbarung",
        },
    },

    "private-psychotherapie": {
        title: "Was ist eine private Psychotherapie?",
        description: "Private Psychotherapie",
        sections: [
            {
                title: "Was ist eine private Psychotherapie?",
                content: [
                    {
                        type: "text",
                        text: "Eine private Psychotherapie bezeichnet psychotherapeutische Behandlungen, die außerhalb des kassenärztlichen Versorgungssystems erfolgen. Sie wird von approbierten Psychologischen Psychotherapeut:innen angeboten und richtet sich vor allem an Privatversicherte, Beihilfeberechtigte sowie Selbstzahler:innen.",
                    },
                    {
                        type: "text",
                        text: "Die Abrechnung erfolgt nach der Gebührenordnung für Psychotherapeuten (GOP). Gesetzlich versicherte Patient:innen können unter bestimmten Voraussetzungen über das Kostenerstattungsverfahren auch eine Behandlung in psychotherapeutischen Privatpraxen in Anspruch nehmen. Voraussetzungen dafür sind, dass Patient:innen  nachweisen, dass Sie erfolglos auf der Suche nach einer kassenärztlich zugelassenen Psychotherapeut:in sind und innerhalb einer angemessenen Wartezeit keine Behandlung stattfinden kann.",
                    },
                    {
                        type: "text",
                        text: "Private Praxen bieten oft kürzere Wartezeiten und größere Flexibilität bei der Wahl der Therapiemethoden. Die Behandlung in der privaten Psychotherapie umfasst wissenschaftlich anerkannte Verfahren wie Verhaltenstherapie, Systemische Therapie sowie tiefenpsychologisch fundierte oder analytische Psychotherapie.",
                    },
                ],
            },
            {
                title: "In welchem Setting findet eine private Psychotherapie statt?",
                content: [
                    {
                        type: "text",
                        text: "Die private Psychotherapie kann in Form von Einzel- oder Gruppenpsychotherapie durchgeführt werden. Gruppenpsychotherapien können dabei eigenständig oder in Kombination mit einzeltherapeutischen Sitzungen stattfinden.",
                    },
                    {
                        type: "text",
                        text: "Gruppen können dabei offen oder geschlossen sein, abhängig davon ob immer neue Klient:innen oder Patient:innen dazu kommen oder eine zu Beginn einmal gebildete Gruppe über die Sitzungen konstant bleibt. Im gruppentherapeutischen Setting kann sowohl psychoedukativ als auch störungsorientiert gearbeitet werden.",
                    },
                    {
                        type: "text",
                        text: "Eine Gruppe bietet dabei häufig die Möglichkeit sich wechselseitig weiterzuhelfen, Ressourcen zu aktivieren und bedeutungsvolle heilsame soziale Erfahrungen zu machen. Einzelgespräche fokussieren in der Regel neue Aspekte und Perspektiven, bauen Vertrauen auf und leiten dazu an neues Verhalten auszuprobieren.",
                    },
                ],
            },
            {
                title: "Bei welchen Beschwerden kann eine private Psychotherapie helfen?",
                content: [
                    {
                        type: "text",
                        text: "Eine private Psychotherapie kann bei allen psychischen Beschwerden und Störungen mit Krankheitswert helfen. Bei Rotter & Kolleg:innen decken wir die folgenden Behandlungsfelder und -schwerpunkte ab und bieten wir zielgerichtete und effektive Unterstützung bei einer Vielzahl psychischer Symptome:",
                    },
                    {
                        type: "list",
                        listItems: [
                            "Depressives Erleben und Verhalten",
                            "Prolongierte Trauer und Verbitterung",
                            "Manisches und bipolares Erleben und Verhalten",
                            "Umgang mit Erschöpfung, Stress und Burnout",
                            "Angst-, Panik- und Zwangserleben",
                            "Anorektisches und bulimisches Erleben und Verhalten",
                            "Traumabewältigung und PTBS",
                            "Sexuelle Funktionsstörungen",
                            "Schlafstörungen und -probleme",
                            "Psychosomatische Beschwerden und Schmerzen",
                            "Interaktions- und Persönlichkeitsstörungen",
                            "Suchtbezogenes Erleben und Verhalten",
                        ],
                    },
                ],
            },
            {
                title: "Wie läuft eine private Psychotherapie ab?",
                content: [
                    {
                        type: "text",
                        text: "Nach einer erfolgreichen Terminvereinbarung für die private Psychotherapie finden sogenannte probatorische Sitzungen und psychotherapeutische Sprechstunden statt. In diesen Sitzungen führt die Therapeut:in mit der Klient:in oder Patient:in eine Anamnese durch und gibt eine generelle Empfehlung, ob eine ambulante Psychotherapie helfen kann. Beide Seiten prüfen, ob eine vertrauensvolle Beziehung aufgebaut werden konnte und ob sie gemeinsam an den psychischen Problemen und Herausforderungen arbeiten möchten. Wenn sowohl Psychotherapeut:in als auch Klient:in oder Patient:in zustimmen kann die private Psychotherapie beginnen.",
                    },
                    {
                        type: "text",
                        text: "Psychotherapeutische Sitzungen dauern in der Regel ca. 50 Minuten und finden häufig einmal pro Woche statt. Die erste genehmigungsfreie probatorische Phase umfasst in der Regel zwischen fünf und sieben Sitzungen. Die weiteren 24Sitzungen sind in der Regel ebenfalls genehmigungsfrei und finden nach Möglichkeit als sogenannte Kurzzeittherapie statt. Erst nach diesen Sitzungen wird im Regelfall ein Langzeitantrag für weitere Sitzungen im Rahmen der privaten Psychotherapie notwendig.",
                    },
                    {
                        type: "text",
                        text: "Die Dauer der Psychotherapie ist sehr individuell und unterschiedlich. Ihre behandelnde Psychotherapeut:in wird Ihnen jedoch nach der probatorischen Phase eine Einschätzung dazu geben, wie viele Sitzungen ihr Anliegen voraussichtlich benötigt.",
                    },
                ],
            },
            {
                title: "Welche Verfahren nutzt die private Psychotherapie?",
                content: [
                    {
                        type: "text",
                        text: "Die private Psychotherapie nutzt alle wissenschaftlichen Verfahren. Im Rahmen der Behandlung bei Rotter & Kolleg:innen nutzen wir einen integrativen Ansatz, der mitunter die Verhaltenstherapie beinhaltet und sich an Ihren psychischen Symptomen und Problembereichen orientiert.",
                    },
                    {
                        type: "text",
                        text: "Gemeinsam entwickeln wir  störungsbezogenes Problemverständnis und ein hypothetisches Modell zur Erklärung Ihrer Schwierigkeiten. Kognitive Ansätze umfassen das Herausarbeiten problemunterhaltender Grundannahmen und Lebensmottos sowie das Angebot von Alternativen.",
                    },
                    {
                        type: "text",
                        text: "Weitere Methoden umfassen unteranderempositive Ansätze, insbesondere bei Angsterkrankungen, sowie Rollenspiele zur Erprobung von alternativen Verhalten. Im Zuge einer systemischen Behandlung legen wir einen Schwerpunkt auf den sozialen Kontext ihrer Symptomatik. So werden wir uns gemeinsam die Funktionalität Ihrer Beschwerden näher anschauen. So kann depressives Erleben beispielweise als Signal für eine Pause und eine Überlastung dienen. Hierzu werten wir Ihre Symptome konsequent als Lösungsversuch einer für Sie schwierigen Problematik.",
                    },
                    {
                        type: "text",
                        text: "Techniken umfassen dabei beispielsweise die Externalisierung und Visualisierung von Gefühlen und schwierigen Anteilen, als auch die Arbeit mit dem Systembrett. Je nach Fallkonstellation werden wir, für Sie wichtige Bezugspersonen in die private Psychotherapie mit einbeziehen.",
                    },
                ],
            },
            {
                title: "Terminvereinbarung und Anmeldung für die private Psychotherapie",
                content: [
                    {
                        type: "text",
                        text: "Wenn Sie eine private Psychotherapie bei Rotter & Kolleg:innnen aufnehmen möchten, können Sie sich als Neupatient:in sowohl online als auch telefonisch anmelden. Sobald wir freie Kapazitäten haben, werden wir Ihnen einen Termin vermitteln.",
                    },
                    {
                        type: "text",
                        text: "Falls dies nicht möglich ist, werden wir Sie auf unsere Warteliste setzen. Sie werden dann zu einem späteren Zeitpunkt von einer Psychotherapeut:in kontaktiert, die die ambulante Psychotherapie mit Ihnen durchführen wird.",
                    },
                ],
            },
        ],
    },

    kosten: {
        title: "Kosten",
        description: "Kosten",
        sections: [
            {
                title: "",
                content: [
                    {
                        type: "text",
                        text: "Die Abrechnung unserer Leistungen richtet sich nach der Gebührenordnung für Psychotherapeuten (GOP) in Verbindung mit der Abrechnungsempfehlung für psychotherapeutische Leistungen zwischen der Bundespsychotherapeutenkammer (BPtK), der Bundesärztekammer (BÄK), dem Verband der Privaten Krankenversicherung und den Beihilfeträgern von Bund und Ländern.",
                    },
                ],
            },
            {
                title: "",
                content: [
                    {
                        type: "text",
                        text: "Die psychotherapeutische Behandlung bemisst sich in der Regel am 2,3-fachen Satz. Gebührenziffern können jedoch bis zum 3,5-fachen Satz gesteigert werden, sofern die Erbringung psychotherapeutischer Leistungen besonders schwierig ist, außergewöhnlich lange dauert oder andere Umstände vorherrschen, die die Ausführung psychotherapeutischer Leistungen erschweren.",
                    },
                ],
            },
            {
                title: "",
                content: [
                    {
                        type: "text",
                        text: "Trotz unserem Bemühen um eine vollständige Kostenerstattung kann nicht ausgeschlossen werden, dass einige private Krankenversicherungen sowie die Beihilfe nicht die alle Kosten im Rahmen der psychotherapeutischen Behandlung erstatten, sodass eventuell ein Teil der Kosten durch Patient:innen selbst getragen werden muss.",
                    },
                    {
                        type: "text",
                        text: "Selbstverständlich unterstützen wir Sie gerne bei der Beantragung der Kostenübernahme bei Ihrem Kostenträger. Paartherapie, Beratung und Coaching berechnen wir analog zu einer psychotherapeutischen Sitzung, wobei abweichend von einer Heilbehandlung auch ein Zuschlag in der Höhe der geltenden Mehrwertsteuer notwendig wird.",
                    },
                ],
            },
            {
                title: "Private Krankenkassen und Beihilfe von Bund und Ländern",
                content: [
                    {
                        type: "text",
                        text: "Grundsätzlich besteht die Möglichkeit, dass Private Krankenkassen sowie die Beihilfe von Bund und Ländern die Kosten einer psychotherapeutischen Behandlung vollständig übernehmen. Je nach Versicherungstarif gibt es jedoch eine unterschiedliche Anzahl durchzuführender Sitzungen sowie Genehmigungsvorbehalte. Bitte erfragen Sie daher vorab bei Ihrem Kostenträger die Konditionen für eine ambulant durchgeführte Psychotherapie durch Psychologische Psychotherapeut:innen.",
                    },
                ],
            },
            {
                title: "Selbstzahler:innen",
                content: [
                    {
                        type: "text",
                        text: "Selbstverständlich besteht auch die Möglichkeit, dass Sie die Kosten einer Therapie oder einer psychologischen Beratung oder eines Coachings selbst bezahlen. Häufig äußern Klient:innen und Patient:innen den Vorteil, dass dadurch keine psychischen Diagnosen vergeben und bekannt werden. Die resultierenden Kosten können zusätzlich in der Regel im Rahmen Ihrer Steuerklärung steuermindernd angebracht werden.",
                    },
                ],
            },
            {
                title: "Gesetzlich krankenversicherte Klient:innen und Patient:innen",
                content: [
                    {
                        type: "text",
                        text: "Leider können wir gesetzlich krankenversicherte Patient:innen derzeit aufgrund eines fehlenden Kassensitzes nicht psychotherapeutisch behandeln. Es gibt jedoch die Möglichkeit ein sogenanntes Kostenerstattungsverfahren bei Ihrer gesetzlichen Krankenkasse zu beantragen. In diesem Fall müssen Sie in der Regel nachweisen, dass Sie erfolglos auf der Suche nach einer kassenärztlich zugelassenen Psychotherapeut:in sind und innerhalb einer angemessenen Zeit keine Behandlung stattfinden kann.",
                    },
                ],
            },
            {
                title: "Ausfallhonorar",
                content: [
                    {
                        type: "text",
                        text: "Für Terminversäumnisse und kurzfristige Absagen weniger als 48 Stunden vor dem vereinbarten Termin stellen wir ein Ausfallhonorar in Höhe von mindestens 100,00 € für Behandlungssitzungen, ggfs. zzgl. MwSt. (maximal jedoch 80% des entgangenen Honorars zzgl. MwSt.) in Rechnung. Das Ausfallhonorar wird nicht durch die Krankenkasse, Versicherung oder einen anderen Kostenträger erstattet und muss durch die Klient:in oder Patient:in getragen werden.",
                    },
                ],
            },
        ],
    },

    "haufige-fragen": {
        title: "Häufige Fragen",
        description: "Häufige Fragen",
        sections: [
            {
                title: "Was ist der Unterschied zwischen Beratung, Coaching und Psychotherapie?",
                content: [
                    {
                        type: "text",
                        text: "Beratung und Coaching sind psychologische Dienstleistungen außerhalb der Heilkunde, die sich mit der Lösung von unterschiedlichen Problemen, Herausforderungen und Konflikten beschäftigen. Während Coaching häufig die persönliche Weiterentwicklung des Coachees betrifft, fokussiert Beratung häufig den lebensweltlichen oder beruflichen Kontext. Beide Leistungen können nicht über die Krankenkasse abgerechnet werden.",
                    },
                ],
            },
            {
                title: "Wie wirkt eine Psychotherapie?",
                content: [
                    {
                        type: "text",
                        text: "Die Wirkung von Psychotherapie als wechselseitiges problem- und lösungsorientiertes Gespräch  wurde in zahlreichen wissenschaftlichen Studien nachgewiesen. Psychotherapie steigert dabei evidenzbasiert insbesondere die Lebensqualität und das Wohlbefinden. Im persönlichen Gespräch klären wir zu Beginn mit Ihnen Erfolgschancen, die Prognose sowie mögliche Nebenwirkungen ab.",
                    },
                ],
            },
            {
                title: "Was ist der Unterschied zwischen Psychologischen Psychotherapeut:innen, Psychiater:innen, Psycholog:nnen und Heilpraktiker:innen für Psychotherapie?",
                content: [
                    {
                        type: "text",
                        text: "Psychologische Psychotherapeut:innen sind Psycholog:innen, die nach Ihrem grundständigem Studium eine mehrjährige Psychotherapieausbildung im Umfang zwischen drei und sechs Jahren absolviert haben und damit den Goldstandard für psychotherapeutische Leistungen in Deutschland darstellen.",
                    },
                    {
                        type: "text",
                        text: "Psychiater:nnen sind Ärzt:innen, die nach dem Medizinstudium eine Weiterbildung in Psychiatrie und Psychotherapie absolviert haben. Als Fachärzt:innen sind sie primär für die medikamentöse Behandlung psychischer Erkrankungen zuständig. Wobei einige Psychiater:innen auch Psychotherapie erbringen.",
                    },
                    {
                        type: "text",
                        text: "Psycholog:nnen haben ein Bachelor- und Masterstudium der Psychologie abgeschlossen. Sie dürfen nur unter Weisung und Anleitung von anderen Heilbehandler:innen tätig sein und haben keine zusätzliche postgraduale Ausbildung zur Psychologischen Psychotherapeut:in. Folglich dürfen Sie keine Heilbehandlungen und damit keine Psychotherapie anbieten. Sie dürfen lediglich beratend tätig sein.",
                    },
                    {
                        type: "text",
                        text: "Heilpraktiker:innen für Psychotherapie durchlaufen keine geregelte und standardisierte Aus- und Weiterbildung. Es erfolgt lediglich eine Prüfung beim örtlichen Gesundheitsamt. Während Ärzt:innen und Psychotherapeut:innen kammerrechtliche Vorgaben und Auflagen, wie bspw. Fortbildungspflichten erfüllen müssen, ist das Heilpraktiker:innen freigestellt.",
                    },
                ],
            },
            {
                title: "Wie viele Sitzungen benötige ich?",
                content: [
                    {
                        type: "text",
                        text: "Da jeder Mensch und jedes Problem individuell ist, ist es nicht leicht den Umfang beraterischer oder psychotherapeutischer Leistungen einzuschätzen. Standardmäßig absolvieren Klient:innen und Patient:innen bei uns jedoch zwischen 12 bis 18 Sitzungen. Je nach Problemstellung bedürfen einzelne Klient:innen und Patient:innen jedoch nur wenige Sitzungen oder bis zu maximal 48 beziehungsweise 80 Sitzungen.",
                    },
                ],
            },
            {
                title: "Wie lange dauert eine Sitzung?",
                content: [
                    {
                        type: "text",
                        text: "Eine Beratungs- oder Psychotherapiesitzung dauert standardmäßig 50 Minuten und kann bei Bedarf auch ausgeweitet werden. Es sind ebenfalls halbe Sitzungen im Umfang von 25 Minuten sowie kürzer dauernde Gespräche und Begleitungen via Telefon oder E-Mail möglich. Selbstredend nehmen wir uns viel Zeit Ihnen und Ihrem Anliegen angemessen zu begegnen.",
                    },
                ],
            },
        ],
    },
};

export interface TerminvereinbarungContent {
    title: string;
    paragraphs: string[];
}

export const terminvereinbarungContent: TerminvereinbarungContent = {
    title: "Angebote und Terminvereinbarung",
    paragraphs: [
        "Rotter & Kolleg:innen bietet Psychotherapie, Beratung und Coaching in Ulm, Stuttgart und Karlsruhe an. Wir nehmen uns bewusst Zeit, um eine ruhige und vertrauensvolle Atmosphäre zu schaffen und Raum für eine persönliche und individuelle Begleitung und Weiterentwicklung zu geben. Ihre Terminzeit ist dabei ausschließlich für Sie reserviert, damit Sie sich voll auf den therapeutischen Prozess einlassen können.",
        "Wenn Sie eine Psychotherapie, eine Beratung oder ein Coaching bei Rotter & Kolleg:innnen aufnehmen möchten, können Sie sich online oder telefonisch anmelden. Wir werden Sie zeitnah für eine Terminvereinbarung kontaktieren.",
        "Neben Psychotherapie, Beratung und Coaching im Einzel- und Gruppensetting bieten wir auch Familien- und Paarberatung sowie -therapie oder psychodiagnostische Leistungen (bspw. bei Verdacht auf ADHS oder Autismus) sowie Gutachten (bspw. bei Adipositas und gewünschter Magenverkleinerungs-OP) an.",
    ],
};

export function getLocationSpecificSections(locationId: string): ContentSection[] {
    const locationContent = locationSpecificSections[locationId];
    if (!locationContent) return [];

    return [
        {
            title: locationContent.angeboteTitle,
            content: [
                {
                    type: "text",
                    text: locationContent.angeboteText,
                },
            ],
        },
        {
            title: locationContent.behandlungsschwerpunkteTitle,
            content: [
                {
                    type: "list",
                    listItems: locationContent.behandlungsschwerpunkteList,
                },
            ],
        },
    ];
}

// Add after the existing interfaces
export interface LocationSpecificContent {
    angeboteTitle: string;
    angeboteText: string;
    behandlungsschwerpunkteTitle: string;
    behandlungsschwerpunkteList: string[];
}

export const locationSpecificSections: Record<string, LocationSpecificContent> = {
    ulm: {
        angeboteTitle: "Angebote am Standort Ulm",
        angeboteText:
            "An unserem Standort in Ulm in unseren Räumlichkeiten am Münsterplatz 40 und in der Einsteinstraße 35 bieten wir Ihnen sowohl Einzel- als auch Gruppenpsychotherapie, Beratung und Coaching an. Zusätzliche Angebote umfassen Paar- und Familienberatung sowie -therapie oder diagnostische Leistungen (bspw. bei ADHS oder Autismus) sowie Gutachtenerstellung (bspw. Magen-OP bei Adipositas oder Namensveränderung aufgrund klinischen Leidensdrucks). Selbstredend bieten wir auch kollegiale Fachberatung und Supervision sowie auf Sie zugeschnittene individuelle Seminare oder Workshops an.",
        behandlungsschwerpunkteTitle: "Behandlungsschwerpunkte",
        behandlungsschwerpunkteList: [
            "Depressives Erleben und Verhalten",
            "Prolongierte Trauer und Verbitterung",
            "Manisches und bipolares Erleben und Verhalten",
            "Umgang mit Erschöpfung, Stress und Burnout",
            "Angst-, Panik- und Zwangserleben",
            "Anorektisches und bulimisches Erleben und Verhalten",
            "Traumabewältigung und PTBS",
            "Sexuelle Funktionsstörungen",
            "Schlafstörungen und -probleme",
            "Psychosomatische Beschwerden und Schmerzen",
            "Interaktions- und Persönlichkeitsstörungen",
            "Suchtbezogenes Erleben und Verhalten",
        ],
    },
    stuttgart: {
        angeboteTitle: "Angebote am Standort Stuttgart",
        angeboteText:
            "An unserem Standort in Stuttgart in unseren Räumlichkeiten in der Martin-Luther-Straße 22 bieten wir Ihnen sowohl Einzel- als auch Gruppenpsychotherapie, Beratung und Coaching an. Zusätzliche Angebote umfassen Paar- und Familienberatung sowie -therapie oder diagnostische Leistungen (bspw. bei ADHS oder Autismus) sowie Gutachtenerstellung (bspw. Magen-OP bei Adipositas oder Namensveränderung aufgrund klinischen Leidensdrucks). Selbstredend bieten wir auch kollegiale Fachberatung und Supervision sowie auf Sie zugeschnittene individuelle Seminare oder Workshops an.",
        behandlungsschwerpunkteTitle: "Behandlungsschwerpunkte",
        behandlungsschwerpunkteList: [
            "Depressives Erleben und Verhalten",
            "Prolongierte Trauer und Verbitterung",
            "Manisches und bipolares Erleben und Verhalten",
            "Umgang mit Erschöpfung, Stress und Burnout",
            "Angst-, Panik- und Zwangserleben",
            "Anorektisches und bulimisches Erleben und Verhalten",
            "Traumabewältigung und PTBS",
            "Sexuelle Funktionsstörungen",
            "Schlafstörungen und -probleme",
            "Psychosomatische Beschwerden und Schmerzen",
            "Interaktions- und Persönlichkeitsstörungen",
            "Suchtbezogenes Erleben und Verhalten",
        ],
    },
    karlsruhe: {
        angeboteTitle: "Angebote am Standort Karlsruhe",
        angeboteText:
            "An unserem Standort in Karlsruhe in unseren Räumlichkeiten in der Ettlinger Straße 59 bieten wir Ihnen sowohl Einzel- als auch Gruppenpsychotherapie, Beratung und Coaching an. Zusätzliche Angebote umfassen Paar- und Familienberatung sowie -therapie oder diagnostische Leistungen (bspw. bei ADHS oder Autismus) sowie Gutachtenerstellung (bspw. Magen-OP bei Adipositas oder Namensveränderung aufgrund klinischen Leidensdrucks). Selbstredend bieten wir auch kollegiale Fachberatung und Supervision sowie auf Sie zugeschnittene individuelle Seminare oder Workshops an.",
        behandlungsschwerpunkteTitle: "Behandlungsschwerpunkte",
        behandlungsschwerpunkteList: [
            "Depressives Erleben und Verhalten",
            "Prolongierte Trauer und Verbitterung",
            "Manisches und bipolares Erleben und Verhalten",
            "Umgang mit Erschöpfung, Stress und Burnout",
            "Angst-, Panik- und Zwangserleben",
            "Anorektisches und bulimisches Erleben und Verhalten",
            "Traumabewältigung und PTBS",
            "Sexuelle Funktionsstörungen",
            "Schlafstörungen und -probleme",
            "Psychosomatische Beschwerden und Schmerzen",
            "Interaktions- und Persönlichkeitsstörungen",
            "Suchtbezogenes Erleben und Verhalten",
        ],
    },
};

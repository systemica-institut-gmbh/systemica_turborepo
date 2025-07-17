import React from 'react';
import Content from '../../components/shared/content';
import Banner from '@repo/ui/components/common/banner';
import FooterBanner from '@repo/ui/components/common/FooterBanner';

interface ContentItem {
    type: string;
    text?: string;
    listItems?: string[];
    listType?: string;
}

interface Section {
    title: string;
    content: ContentItem[];
}

const sections: Section[] = [
    {
        title: 'Beratung Karlsruhe: Was ist eine psychologische Beratung?',
        content: [
            {
                type: 'text',
                text:
                    'Psychologische Beratung bezeichnet ein Hilfs- und Unterstützungsangebot durch unsere Beratung Karlsruhe für Menschen, die sich in schwierigen Lebenssituationen befinden oder vor persönlichen Herausforderungen stehen, ohne dass diese psychische Symptome mit Krankheitswert zeigen. Die Beratung zielt darauf ab, das Wohlbefinden zu verbessern, die Lebensqualität zu steigern und individuelle Lösungsstrategien zu entwickeln.',
            },
            {
                type: 'text',
                text:
                    'Im Rahmen der Beratung können persönliche Anliegen wie Beziehungsprobleme, berufliche Unsicherheiten und Ängste, Entscheidungskonflikte oder Probleme bei der Bewältigung von Stress thematisiert werden. Im Vordergrund steht dabei die Aktivierung eigener Ressourcen und die Förderung der Selbstreflexion. Psychologische Beratung ist keine heilkundliche Psychotherapie und ersetzt diese daher auch nicht. Sie ist vielmehr eine Präventivmaßnahme zur Unterstützung in schwierigen Lebensphasen.',
            },
            {
                type: 'text',
                text:
                    'Die Beratung Karlsruhe erfolgt in einem geschützten Rahmen, in dem Vertraulichkeit und Wertschätzung geboten sind. Sie kann sowohl in Einzel- als auch in Gruppengesprächen stattfinden und ist in der Regel zeitlich begrenzt. Psychologische Beratung bietet somit eine wertvolle Hilfe zur Selbsthilfe und unterstützt dabei, alternative und neue Perspektiven zu gewinnen und gestärkt aus schwierigen Situationen hervorzugehen.',
            },
        ],
    },
    {
        title: 'Beratung Karlsruhe: Was ist der Unterschied zwischen Beratung und Coaching',
        content: [
            {
                type: 'text',
                text:
                    'Coaching und psychologische Beratung sind beides unterstützende Prozesse, unterscheiden sich jedoch in Zielsetzung, Methodik und Anwendungsbereich.',
            },
            {
                type: 'text',
                text:
                    'Coaching ist zukunftsorientiert und fokussiert sich auf die Entwicklung eigener Potenziale sowie das Erreichen konkret umschriebener und definierter Ziele. Der Coach begleitet den Coachee dabei, für sich selbst Lösungen zu erarbeiten, ohne direkte Ratschläge zu geben. Typische Themen im Coaching sind die berufliche Karriereentwicklung, Entscheidungsfindungen oder die persönliche Weiterentwicklung.',
            },
            {
                type: 'text',
                text:
                    'Psychologische Beratung in der Beratung Karlsruhe hingegen richtet sich an Personen, die sich in belastenden Lebenssituationen befinden, jedoch keine psychische Störung imit Krankheitswert aufweisen. Sie bietet Unterstützung bei der Bewältigung von Krisen, Konflikten oder auch Entscheidungsproblemen und kann sowohl gegenwarts- als auch vergangenheitsorientiert sein. Im Gegensatz zum Coaching kann die Beratung auch Elemente der Fachberatung enthalten, das heißt, dass die Berater:innen auch Ihre Fachexpertise und ihr Wissen auf Wunsch mit einbringen.',
            },
        ],
    },
    {
        title: 'Beratung Karlsruhe: Was ist der Unterschied zwischen psychologischer Beratung und Psychotherapie?',
        content: [
            {
                type: 'text',
                text:
                    'Psychotherapie und psychologische Beratung unterscheiden sich in Zielsetzung, rechtlichem Rahmen und Anwendungsbereich bei der Beratung Karlsruhe.',
            },
            {
                type: 'text',
                text:
                    'Psychotherapie ist eine heilkundliche Behandlung, die sich auf die Diagnose und Therapie psychischer Erkrankungen mit Krankheitswert konzentriert, wie z. B. depressive Störungen oder Angsterkrankungen. Sie darf nur von approbierten Psychotherapeut:innen durchgeführt werden und wird in der Regel von den gesetzlichen und privaten Krankenkassen – bei Vorliegen einer krankheitswertigen Störung - übernommen.',
            },
            {
                type: 'text',
                text:
                    'Psychologische Beratung hingegen richtet sich an psychisch „gesunde“ Menschen, die Unterstützung bei konkreten Lebensproblemen oder Entscheidungssituationen suchen, etwa ob Sie in Beziehung verbleiben sollen oder ob eine berufliche Veränderung angegangen werden sollte. Die Psychologische Beratung ist lösungsorientiert, meist zu Beginn terminiert und darf keine psychischen Störungen behandeln.',
            },
            {
                type: 'text',
                text:
                    'Die Wahl zwischen Psychotherapie und Beratung hängt von der individuellen Situation ab: Liegt behandlungsbedürftige Erkrankung nach der Psychotherapie-Richtlinie vor, ist Psychotherapie angezeigt; bei Alltagsproblemen kann eine psychologische Beratung bei der Beratung Karlsruhe hilfreich sein.',
            },
        ],
    },
    {
        title: 'Beratung Karlsruhe: Formen von psychologischer Beratung',
        content: [
            {
                type: 'text',
                text:
                    'Psychologische Beratung kennt viele Formate, die je nach Lebenssituation und Anliegen individuell durch Berater:innen an Ihre Klient:innen angepasst werden können. Zu den häufigsten zählen:',
            },
            {
                type: 'list',
                listItems: [
                  'Einzelberatung mit der Fokussierung auf persönliche Themen wie Entscheidungsfindung, Selbstwert oder die Bewältigung von Stress.',
                  'Paarberatung mit Fokus Paare bei Kommunikationsproblemen, Konflikten oder Beziehungsfragen zu unterstützen.',
                  'Familienberatung mit dem Fokus Familien und ihre Dynamiken zu verstehen und gemeinsam Lösungen zu entwickeln.',
                  'Berufs- und Karriereberatung mit dem Fokus berufliche Veränderungen oder Konflikte am Arbeitsplatz zu begleiten.',
                  'Online-Beratung als ortsunabhängige Unterstützung über digitale Kanäle wie Videochat oder E-Mail.'
                ]
            },
            {
                type: 'text',
                text: 'Jede dieser Beratungsformen der Beratung Karlsruhe zielt darauf ab, individuelle Ressourcen zu stärken und neue Perspektiven zu eröffnen. Die Auswahl der passenden Form hängt von den spezifischen Bedürfnissen und Zielen der Klient:innen ab.'
            }
        ],
    },
    {
        title: 'Beratung Karlsruhe: Warum eine Psycholog:in oder eine Psychotherapeut:in?',
        content: [
            {
                type: 'text',
                text:
                    'Psychologische Psychotherapeut:innen sind besonders qualifiziert für psychologische Beratung, da sie über eine fundierte akademische Ausbildung in Psychologie verfügen und eine mehrjährige, staatlich anerkannte Psychotherapieausbildung in einem Richtlinienverfahren absolviert haben. Diese umfassende Qualifikation ermöglicht es ihnen, komplexe menschliche psychische Prozesse zu verstehen und individuell auf die Bedürfnisse ihrer Klient:innen einzugehen.',
            },
            {
                type: 'text',
                text:
                    'Im Rahmen der Beratung können sie auf ein breites Spektrum wissenschaftlich fundierter Methoden zurückgreifen, um Menschen in herausfordernden Lebenssituationen zu unterstützen. Dabei steht bei der Beratung Karlsruhe nicht die Behandlung einer psychischen Erkrankung im Vordergrund, sondern die Förderung von Eigenreflektion, das Aktivieren von Ressourcen und die Entwicklung neuer Perspektiven.',
            },
            {
                type: 'text',
                text:
                    'Die Kombination aus tiefgehendem Fachwissen und praktischer Erfahrung macht Psychotherapeut:innen zu besonders kompetenten Ansprechpartner:innen für psychologische Beratung. Sie bieten nicht nur einen geschützten Raum, in dem Klient:innen ihre Anliegen offen ansprechen können, sondern auch ein ausgeprägtes Fachwissen, um adäquate Hilfe zu leisten.',
            },
        ],
    },
    {
        title: 'Beratung Karlsruhe: Ablauf, Terminvereinbarung und Qualifikation',
        content: [
            {
                type: 'text',
                text:
                    'Der Ablauf einer psychologischen Beratung beginnt bei der Beratung Karlsruhe mit einem unverbindlichen Kennenlerngespräch, in dem die Anliegen und Ziele potentieller Klient:innen besprochen werden. Dieses Kennenlernen dient dazu, eine vertrauensvolle Basis zu schaffen und zu klären, ob die psychologische Beratung auch Ihren Bedürfnissen entspricht. Die Terminvereinbarung erfolgt via E-Mail, Telefon oder Kontaktformular. Selbstredend können die Beratungen sowohl persönlich als auch online stattfinden, je nachdem, was für Sie am besten passt. Die Berater:innen unserer Beratung Karlsruhe verfügen über einen Abschluss in Psychologie und Psychotherapie sowie über spezifische Weiterbildungen in verschiedenen Gesprächsmethoden. Durch kontinuierliche Fortbildungen stellen wir sicher, dass unsere Beratung stets lege artis und evidenzbasiert erfolgt. Unser Ziel ist es, Sie professionell und einfühlsam bei der Bewältigung Ihrer Herausforderungen zu unterstützen.',
            }
        ]
    }
];

export default function BeratungKarlsruhe() {
    return (
        <>
            <div className="container mx-auto px-8 sm:px-14 lg:px-16">
                <div className="lg:px-10 mx-auto overflow-x-hidden grid gap-10 my-10">
                    {sections.slice(0, 4).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <div className='bg-[--accent]'>
                <div className='container mx-auto px-0 sm:px-6 lg:px-20'>
                    <Banner title="Beratung in Ulm, Stuttgart und Karlsruhe" subtitle="Beratung gemeinsam gestalten" description="Unser Team aus Psycholog:innen und Psychotherapeut:innen bietet passgenaue und individuell auf Sie zugeschnittene psychologische Beratung." activeButton="Zur Terminvereinbarung" secondaryButton="Zu Psydot®" />
                </div>
            </div>
            <div className="container mx-auto px-8 sm:px-14 lg:px-16">
                <div className="lg:px-10 mx-auto overflow-x-hidden grid gap-10 my-10">
                    {sections.slice(4).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <FooterBanner 
                title="Sie haben Fragen? Nutzen Sie unser Kontaktformular orden rufen Sie uns an." 
                boosterKeywords={['Kontaktformular', 'rufen']} 
                links={['Ambulanz', 'Psychotherapie', 'Therapie-und Beratungsangebote']} 
            />
        </>
    );
}
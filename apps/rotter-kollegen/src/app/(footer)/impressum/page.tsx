import Link from "next/link";
import { Heading, Text } from "@/components/ui/typography";
import { Mail, Phone, Printer } from "lucide-react";
import IconLink from "@/components/ui/icon-link";
import NavLink from "@/components/ui/nav-link";

export default function ImpressumPage() {
    return (
        <div className="grid max-w-4xl space-y-14 overflow-x-hidden md:space-y-24 md:px-24">
            <div className="space-y-8">
                <div className="mb-8">
                    <Heading level="h1" className="mb-4">
                        Impressum
                    </Heading>
                </div>

                <div className="space-y-8">
                    {/* Sitz der Gesellschaft */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Sitz der Gesellschaft
                        </Heading>
                        <div className="flex flex-col gap-1">
                            <Text variant="body">Systemica Institut GmbH</Text>
                            <Text variant="body">Einsteinstraße 35</Text>
                            <Text variant="body">89077 Ulm</Text>
                        </div>
                    </section>

                    {/* Kontakt */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Kontakt
                        </Heading>
                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <div className="grid gap-1">
                                    <IconLink
                                        href="tel:+4973171886242"
                                        icon={Phone}
                                        text="+49 731 718 862 42"
                                        color="text-secondary-text"
                                    />
                                    <IconLink
                                        href="mailto:kontakt@systemica-ambulanz.de"
                                        icon={Mail}
                                        text="kontakt@systemica-ambulanz.de"
                                        color="text-secondary-text"
                                    />
                                </div>
                                <div className="mt-2">
                                    <NavLink href="/kontakt" text="Kontaktformular" inline target="_self" />
                                </div>
                            </div>

                            <Text variant="body">
                                Die Systemica Ambulanzen sind Teil unserer staatlich anerkannten Ausbildungsstätte nach
                                § 6 des Psychotherapeutengesetzes (PsychThG) und durch die Kassenärztliche Vereinigung
                                Baden-Württemberg zur Abrechnung mit Krankenversicherten ermächtigt.
                            </Text>

                            <Text variant="body">
                                Handelsregister Ulm, HRB: 739461
                                <br />
                                Umsatzsteuer-Identifikationsnummer: DE328932264
                                <br />
                                Geschäftsführung: Patrick Rotter
                            </Text>
                        </div>
                    </section>

                    {/* Berufsbezeichnung */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Berufsbezeichnung
                        </Heading>
                        <Text variant="body">
                            In unseren Institutsambulanzen arbeiten Psycholog*innen (Diplom/Master) unter Supervision
                            von approbierten Psychologischen und Ärztlichen Psychotherapeut*innen. Titel anerkannt oder
                            verliehen in der Bundesrepublik Deutschland.
                        </Text>
                    </section>

                    {/* Bankverbindung */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Bankverbindung
                        </Heading>
                        <div className="flex flex-col gap-1">
                            <Text variant="body">Systemica Institut GmbH</Text>
                            <Text variant="body">IBAN DE36 1001 0123 6698 6915 65</Text>
                            <Text variant="body">BIC/SWIFT QNTODEB2XXX</Text>
                        </div>
                    </section>

                    {/* Aufsichtsbehörden */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Aufsichtsbehörden
                        </Heading>
                        <div className="space-y-2">
                            <div className="flex flex-col gap-1">
                                <Text variant="body">Staatlich anerkannt durch das</Text>
                                <Text variant="body">Regierungspräsidium Stuttgart</Text>
                                <Text variant="body">Landesprüfungsamt für Medizin und Pharmazie</Text>
                                <Text variant="body">Referat 95</Text>
                            </div>
                            <div className="flex flex-col gap-1">
                                <Text variant="body">Ruppmannstr. 21</Text>
                                <Text variant="body">70565 Stuttgart</Text>
                            </div>
                        </div>
                    </section>

                    {/* Kassenärztliche Vereinigung */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Kassenärztliche Vereinigung
                        </Heading>
                        <div className="space-y-4">
                            <Text variant="body">
                                Kassenärztliche Vereinigung Baden-Württemberg Körperschaft des öffentlichen Rechts
                            </Text>

                            <div className="flex flex-col gap-1">
                                <Text variant="body">Albstadtweg 11</Text>
                                <Text variant="body">70565 Stuttgart</Text>
                            </div>

                            <div className="grid gap-1">
                                <IconLink
                                    href="tel:+4971178750"
                                    icon={Phone}
                                    text="+49 711 7875 0"
                                    color="text-secondary-text"
                                />
                                <IconLink
                                    href="tel:+4971178753274"
                                    icon={Printer}
                                    text="+49 711 7875 3274"
                                    color="text-secondary-text"
                                />
                                <IconLink
                                    href="mailto:info@lpk-bw.de"
                                    icon={Mail}
                                    text="info@lpk-bw.de"
                                    color="text-secondary-text"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Berufskammer */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Berufskammer
                        </Heading>
                        <div className="space-y-4">
                            <Text variant="body">
                                Landeskammer für Psychologische Psychotherapeuten und Kinder- und
                                Jugendlichenpsychotherapeuten (Landespsychotherapeutenkammer) Baden-Württemberg
                            </Text>

                            <div className="flex flex-col gap-1">
                                <Text variant="body">Körperschaft des öffentlichen Rechts</Text>
                                <Text variant="body">Jägerstr. 40</Text>
                                <Text variant="body">70174 Stuttgart</Text>
                            </div>

                            <div className="grid gap-1">
                                <IconLink
                                    href="tel:+497116744700"
                                    icon={Phone}
                                    text="+49 711 67 44 70 0"
                                    color="text-secondary-text"
                                />
                                <IconLink
                                    href="tel:+4971167447015"
                                    icon={Printer}
                                    text="+49 711 67 44 70 15"
                                    color="text-secondary-text"
                                />
                                <IconLink
                                    href="mailto:info@lpk-bw.de"
                                    icon={Mail}
                                    text="info@lpk-bw.de"
                                    color="text-secondary-text"
                                />
                            </div>
                        </div>
                    </section>

                    {/* Berufsrechtliche Regelungen */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Berufsrechtliche Regelungen
                        </Heading>
                        <div className="space-y-3">
                            <NavLink
                                href="https://www.lpk-bw.de/sites/default/files/kammer/satzungen/berufsordnung-lpk-bw.pdf"
                                text="Berufsordnung der Landespsychotherapeutenkammer Baden-Württemberg"
                                inline={true}
                                color="text-[#1e9091]"
                            />

                            <NavLink
                                href="https://www.landesrecht-bw.de/jportal/?quelle=jlink&query=HeilBKG+BW+%C2%A7+32&psml=bsbawueprod.psml&max=true"
                                text="Heilberufe-Kammergesetz Baden-Württemberg"
                                inline={true}
                                color="text-[#1e9091]"
                            />

                            <NavLink
                                href="https://www.gesetze-im-internet.de/psychthg_2020/BJNR160410019.html"
                                text="Psychotherapeutengesetz (PsychThG)"
                                inline={true}
                                color="text-[#1e9091]"
                            />

                            <NavLink
                                href="http://www.gesetze-im-internet.de/psychthappro/BJNR044800020.html"
                                text="Approbationsordnung für Psychotherapeut*innen (PsychThApprO)"
                                inline={true}
                                color="text-[#1e9091]"
                            />

                            <NavLink
                                href="https://www.brd.nrw.de/gesundheit_soziales/LPA-Psychotherapie/pdf-Psychotherapie/PsychTh-APrV.pdf"
                                text="Ausbildungs- und Prüfungsverordnung für Psychologische Psychotherapeut*innen (PsychTh-APrV)"
                                inline={true}
                                color="text-[#1e9091]"
                            />

                            <NavLink
                                href="https://www.brd.nrw.de/gesundheit_soziales/LPA-Psychotherapie/pdf-Psychotherapie/KJPsychTh-APrV.pdf"
                                text="Ausbildungs- und Prüfungsverordnung für Kinder- und Jugendlichenpsychotherapeut*innen (KJPsychTh-APrV)"
                                inline={true}
                                color="text-[#1e9091]"
                            />
                        </div>
                    </section>

                    {/* Streitschlichtung */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Streitschlichtung
                        </Heading>
                        <div className="space-y-4">
                            <Text variant="body">
                                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung bereit:{" "}
                                <Link
                                    href="https://ec.europa.eu/consumers/odr"
                                    className="text-[#1e9091] hover:underline"
                                >
                                    https://ec.europa.eu/consumers/odr
                                </Link>
                            </Text>

                            <Text variant="body">
                                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                                Verbraucherschlichtungsstelle teilzunehmen.
                            </Text>
                        </div>
                    </section>

                    {/* Haftung für Inhalte */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Haftung für Inhalte
                        </Heading>
                        <Text variant="body">
                            Als Diensteanbieter sind wir gemäss § 7 Abs. 1 TMG für eigene Inhalte auf dieser Website
                            nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als
                            Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte Informationen zu
                            überwachen oder Ursachenforschung bezüglich potentiell rechtswidriger Tätigkeiten zu
                            betreiben. Etwaige Verpflichtungen zur Entfernung oder Aufhebung der Nutzung von
                            Informationen nach allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche
                            Haftung kann jedoch erst ab Kenntnisnahme einer konkreten Verletzung geltenden Rechts
                            vorliegen, weshalb mit dem Zeitpunkt des Bekanntwerdens entsprechender Verletzungen
                            geltenden Rechts alle Inhalte umgehend entfernt werden.
                        </Text>
                    </section>

                    {/* Haftung für Links */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Haftung für Links
                        </Heading>
                        <Text variant="body">
                            Unser Angebot enthält Links zu externen Websiten Dritter, auf deren jeweilige Inhalte wir
                            keinen Einfluss haben. Entsprechend übernehmen wir für jegliche Inhalte, die über einen Link
                            zu einer anderen Website geöffnet werden, keinerlei Haftung oder Gewähr. Deshalb können wir
                            für diese Inhalte auch keine Gewähr übernehmen. Für jegliche Inhalte der verlinkten Seiten
                            ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten
                            Seiten wurden zum jeweiligen Zeitpunkt der Verlinkung auf potentielle Verstösse hin
                            überprüft, worauf keine rechtswidrigen Inhalte erkennbar waren. Da eine fortwährende
                            Kontrolle unzumutbar wäre, wird auf diese verzichtet. Sollte jedoch ein entsprechendes
                            rechtliches Vergehen bekannt werden, werden entsprechende Links umgehend entfernt.
                        </Text>
                    </section>

                    {/* Urheberrecht */}
                    <section>
                        <Heading level="h2" className="mb-4">
                            Urheberrecht
                        </Heading>
                        <Text variant="body">
                            Alle Inhalte und Werke dieser Website unterliegen dem deutschen Urheberrecht. Die
                            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen
                            des Urheberrechtes bedürfen der schriftlichen Zustimmung. Soweit die Inhalte auf dieser
                            Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet.
                            Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine
                            Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis um
                            derartige Inhalte umgehend entfernen zu können.
                        </Text>
                    </section>
                </div>
            </div>
        </div>
    );
}

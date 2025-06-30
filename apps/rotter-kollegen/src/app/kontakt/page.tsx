import Content from "@/components/shared/content";
import React from "react";

const sections = [
    {
        title: '',
        content: [
            {
                type: 'text',
                text: 'In Zeiten psychischer Not und großer Herausforderung ist eine unmittelbare Hilfe häufig von größter Bedeutung. Bei Psydot® bemühen wir uns um eine zügige Patient:innenaufnahme und adäquate Hilfe und Unterstützung. Selbstredend bieten wir auch Akuttermine an. In Notfällen, in denen eine Fortführung einer ambulanten Therapie ohne unterstützendes stationäres Umfeld nicht tragbar scheint, verweisen wir Sie auf ausgezeichnete Weiterbehandler:innen.'
            }
        ]
    },
    {
        title: 'Beratung Karlsruhe: Ablauf, Terminvereinbarung und Qualifikation',
        content: [
            {
                type: 'text',
                text:
                    'Um mit uns in Kontakt zu treten, können Sie unser Kontaktformular benutzen, uns eine E-Mail schreiben oder auch uns anrufen.',
            }
        ]
    }
]

export default function Kontakt() {
    return (
        <>
            <div className="container mx-auto px-8 sm:px-14 lg:px-16">
                <div className="lg:px-10 mx-auto overflow-x-hidden grid gap-10 my-10">
                    {sections.slice(0, 4).map((section, idx) => (
                        <Content key={idx} title={section.title} content={section.content} />
                    ))}
                </div>
            </div>
            <div className="container mx-auto px-8 sm:px-14 lg:px-16">
                {/* Restored 3-column contact info section */}
                <div className="lg:px-10 mx-auto grid gap-10 my-10 grid-cols-1 md:grid-cols-3">
                    {/* First Column */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col justify-start shadow-lg">
                        <p className="text-black text-xs font-medium mb-2">Für eine zügige Terminvergabe können Sie das untenstehende Kontaktformular nutzen und ausfüllen.</p>
                    </div>
                    {/* Second Column */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col justify-start shadow-lg">
                        <p className="text-black text-xs font-medium mb-2">Oder Sie schreiben uns alternativ eine E-Mail an <a href="mailto:kontakt@psydot.de" className="underline break-all">kontakt@psydot.de</a>.</p>
                    </div>
                    {/* Third Column */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col justify-start shadow-lg">
                        <p className="text-black text-xs font-medium mb-2">Oder Sie rufen uns unter der <span className="font-medium">0731 / XXXXX</span> an. Sollten Sie uns nicht erreichen, hinterlassen Sie uns bitte eine Sprachnachricht.</p>
                        <div className="mt-4 text-black text-xs">
                            <span className="block font-medium">Telefonische Sprechzeiten:</span>
                            <span className="block">Mo – Mi, 13 – 14 Uhr</span>
                            <span className="block font-medium">0731 / XXXX</span>
                        </div>
                    </div>
                </div>
            </div>
            {/* New stacked container as per provided image */}
            <div className="container mx-auto px-8 sm:px-14 lg:px-16">
                <div className="lg:px-10 mx-auto flex flex-col gap-0 my-10">
                    {/* First Box */}
                    <div className="bg-white rounded-t-2xl border border-gray-200 border-b-0 p-8 text-black text-xs font-medium shadow-lg">
                        Für die Kontaktaufnahme benötigen wir folgende Angaben von Ihnen. Wir melden uns zeitnah bei Ihnen zurück.
                    </div>
                    {/* Second Box */}
                    <div className="bg-white border-x border-gray-200 border-b-0 p-8 text-black text-xs font-medium shadow-lg">
                        Anrede*, Titel*<br />
                        Vorname*, Nachname*<br />
                        Telefon*<br />
                        Mail*<br />
                        Leistung (Psychotherapie, Beratung, Coaching, ADHS Diagnostik, Sonstiges)*<br />
                        Standort*<br />
                        Ihre Nachricht an uns*
                    </div>
                    {/* Third Box */}
                    <div className="bg-white rounded-b-2xl border border-gray-200 p-8 text-black text-xs font-medium shadow-lg">
                        <div className="mb-2">Akute Notfälle und Krisen</div>
                        <div>In akuten psychischen Notfällen oder Krisen können Sie sich auch an die Krisendienste oder die Telefonseelsorge unter der 0800 111 0 111 oder der -222 wenden. Zusätzlich erhalten Sie über die 112 unmittelbar Hilfe.</div>
                    </div>
                </div>
            </div>
            {/* New Standorte container as per provided image */}
            <div className="container mx-auto px-8 sm:px-14 lg:px-16">
                <div className="lg:px-10 mx-auto flex flex-col gap-0 my-10">
                    {/* Heading */}
                    <div className="bg-white rounded-t-2xl border border-gray-200 border-b-0 p-4 text-black text-xs font-medium shadow-lg">
                        <span className="bg-gray-200 text-black px-2 py-1 rounded font-bold">Unsere Standorte</span>
                    </div>
                    {/* Locations Grid */}
                    <div className="bg-white border-x border-gray-200 border-b-0 p-0 shadow-lg">
                        <div className="grid grid-cols-1 md:grid-cols-3 divide-x divide-gray-200">
                            {/* Ulm */}
                            <div className="p-4">
                                <div className="font-bold text-xs mb-2">Psydot® in Ulm</div>
                                <div className="text-xs font-medium mb-2">Münsterplatz 40<br />89073 Ulm</div>
                                <a href="#" className="inline-block bg-gray-100 text-black px-1.5 py-0.5 rounded text-xs font-medium">Navigation &gt; [gmaps-Marke]</a>
                            </div>
                            {/* Stuttgart */}
                            <div className="p-4">
                                <div className="font-bold text-xs mb-2">Psydot® in Stuttgart</div>
                                <div className="text-xs font-medium mb-2">Martin-Luther-Straße 22<br />70372 Stuttgart</div>
                                <a href="#" className="inline-block bg-gray-100 text-black px-1.5 py-0.5 rounded text-xs font-medium">Navigation &gt; [gmaps-Marke]</a>
                            </div>
                            {/* Karlsruhe */}
                            <div className="p-4">
                                <div className="font-bold text-xs mb-2">Psydot® in Karlsruhe</div>
                                <div className="text-xs font-medium mb-2">Ettlinger Straße 59<br />76137 Karlsruhe</div>
                                <a href="#" className="inline-block bg-gray-100 text-black px-1.5 py-0.5 rounded text-xs font-medium">Navigation &gt; [gmaps-Marke]</a>
                            </div>
                        </div>
                        {/* Sprechzeiten row */}
                        <div className=" p-2 text-xs font-medium">Sprechzeiten:</div>
                    </div>
                    {/* Days and Times Table */}
                    <div className="bg-white border-x border-gray-200 border-b-0 shadow-lg">
                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="p-4 border-b md:border-b-0 md:border-r border-gray-200 text-xs font-medium">
                                Montag<br />Dienstag<br />Mittwoch<br />Donnerstag<br />Freitag<br />Samstag<br />Sonntag
                            </div>
                            <div className="p-4 text-xs font-medium">
                                07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />nach Absprache<br />nach Absprache
                            </div>
                        </div>
                    </div>
                    {/* Central Intake Row */}
                    <div className="bg-white border-x border-gray-200 border-b-0 p-2 text-xs font-medium shadow-lg">
                        Zentrale Aufnahme von Klient:innen und Patient:innen
                    </div>
                    {/* Contact Row */}
                    <div className="bg-white rounded-b-2xl border border-gray-200 p-4 text-xs font-medium shadow-lg">
                        <span className="text-black">Tel: 0731/ XXXX</span><br />
                        <span className="text-black">Mail: kontakt@psydot.de</span>
                    </div>
                </div>
            </div>
        </>
    );
}
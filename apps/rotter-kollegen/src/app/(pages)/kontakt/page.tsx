import React from "react";

import Content from "@/components/shared/content";

const sections = [
    {
        title: "",
        content: [
            {
                type: "text",
                text: "In Zeiten psychischer Not und großer Herausforderung ist eine unmittelbare Hilfe häufig von größter Bedeutung. Bei Psydot® bemühen wir uns um eine zügige Patient:innenaufnahme und adäquate Hilfe und Unterstützung. Selbstredend bieten wir auch Akuttermine an. In Notfällen, in denen eine Fortführung einer ambulanten Therapie ohne unterstützendes stationäres Umfeld nicht tragbar scheint, verweisen wir Sie auf ausgezeichnete Weiterbehandler:innen.",
            },
        ],
    },
    {
        title: "Beratung Karlsruhe: Ablauf, Terminvereinbarung und Qualifikation",
        content: [
            {
                type: "text",
                text: "Um mit uns in Kontakt zu treten, können Sie unser Kontaktformular benutzen, uns eine E-Mail schreiben oder auch uns anrufen.",
            },
        ],
    },
];

export default function Kontakt() {
    return (
        <div className={"container mx-auto px-8 sm:px-14 md:px-16"}>
            <div className={"mx-auto my-10 grid gap-10 overflow-x-hidden lg:px-10"}>
                {sections.slice(0, 4).map((section, idx) => (
                    <Content key={idx} title={section.title} content={section.content} />
                ))}
            </div>
            <div className={"mx-auto my-10 grid grid-cols-1 gap-10 md:grid-cols-3 lg:px-10"}>
                {/* First Column */}
                <div
                    className={
                        "border-background flex flex-col justify-start rounded-2xl border bg-white p-8 shadow-lg"
                    }
                >
                    <p className={"mb-2 text-xs font-medium text-black"}>
                        Für eine zügige Terminvergabe können Sie das untenstehende Kontaktformular nutzen und ausfüllen.
                    </p>
                </div>
                {/* Second Column */}
                <div
                    className={
                        "border-background flex flex-col justify-start rounded-2xl border bg-white p-8 shadow-lg"
                    }
                >
                    <p className={"mb-2 text-xs font-medium text-black"}>
                        Oder Sie schreiben uns alternativ eine E-Mail an{" "}
                        <a href={"mailto:kontakt@psydot.de"} className={"break-all underline"}>
                            kontakt@psydot.de
                        </a>
                        .
                    </p>
                </div>
                {/* Third Column */}
                <div
                    className={
                        "border-background flex flex-col justify-start rounded-2xl border bg-white p-8 shadow-lg"
                    }
                >
                    <p className={"mb-2 text-xs font-medium text-black"}>
                        Oder Sie rufen uns unter der <span className={"font-medium"}>0731 / XXXXX</span> an. Sollten Sie
                        uns nicht erreichen, hinterlassen Sie uns bitte eine Sprachnachricht.
                    </p>
                    <div className={"mt-4 text-xs text-black"}>
                        <span className={"block font-medium"}>Telefonische Sprechzeiten:</span>
                        <span className={"block"}>Mo – Mi, 13 – 14 Uhr</span>
                        <span className={"block font-medium"}>0731 / XXXX</span>
                    </div>
                </div>
            </div>

            <div className={"mx-auto my-10 flex flex-col gap-0 lg:px-10"}>
                {/* First Box */}
                <div
                    className={
                        "border-background rounded-t-2xl border border-b-0 bg-white p-8 text-xs font-medium text-black shadow-lg"
                    }
                >
                    Für die Kontaktaufnahme benötigen wir folgende Angaben von Ihnen. Wir melden uns zeitnah bei Ihnen
                    zurück.
                </div>
                {/* Second Box */}
                <div
                    className={
                        "border-background border-x border-b-0 bg-white p-8 text-xs font-medium text-black shadow-lg"
                    }
                >
                    Anrede*, Titel*
                    <br />
                    Vorname*, Nachname*
                    <br />
                    Telefon*
                    <br />
                    Mail*
                    <br />
                    Leistung (Psychotherapie, Beratung, Coaching, ADHS Diagnostik, Sonstiges)*
                    <br />
                    Standort*
                    <br />
                    Ihre Nachricht an uns*
                </div>
                {/* Third Box */}
                <div
                    className={
                        "border-background rounded-b-2xl border bg-white p-8 text-xs font-medium text-black shadow-lg"
                    }
                >
                    <div className={"mb-2"}>Akute Notfälle und Krisen</div>
                    <div>
                        In akuten psychischen Notfällen oder Krisen können Sie sich auch an die Krisendienste oder die
                        Telefonseelsorge unter der 0800 111 0 111 oder der -222 wenden. Zusätzlich erhalten Sie über die
                        112 unmittelbar Hilfe.
                    </div>
                </div>
            </div>

            {/* <div className="lg:px-10 mx-auto flex flex-col gap-0 my-10 p-8">
                <div className="bg-white rounded-t-2xl border border-background border-b-0 text-black text-xs font-medium shadow-lg">
                    <span className="bg-background text-black px-2 py-1 rounded font-bold">Unsere Standorte</span>
                </div>
                <div className="bg-white border-x border-background border-b-0 p-0 shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 divide-x divide-background">
                        <div className="">
                            <div className="font-bold text-xs mb-2">Psydot® in Ulm</div>
                            <div className="text-xs font-medium mb-2">Münsterplatz 40<br />89073 Ulm</div>
                            <a href="#" className="inline-block bg-gray-100 text-black px-1.5 py-0.5 rounded text-xs font-medium">Navigation &gt; [gmaps-Marke]</a>
                        </div>
                        <div className="">
                            <div className="font-bold text-xs mb-2">Psydot® in Stuttgart</div>
                            <div className="text-xs font-medium mb-2">Martin-Luther-Straße 22<br />70372 Stuttgart</div>
                            <a href="#" className="inline-block bg-gray-100 text-black px-1.5 py-0.5 rounded text-xs font-medium">Navigation &gt; [gmaps-Marke]</a>
                        </div>
                        <div className="">
                            <div className="font-bold text-xs mb-2">Psydot® in Karlsruhe</div>
                            <div className="text-xs font-medium mb-2">Ettlinger Straße 59<br />76137 Karlsruhe</div>
                            <a href="#" className="inline-block bg-gray-100 text-black px-1.5 py-0.5 rounded text-xs font-medium">Navigation &gt; [gmaps-Marke]</a>
                        </div>
                    </div>
                    <div className=" p-2 text-xs font-medium">Sprechzeiten:</div>
                </div>
                <div className="bg-white border-x border-background border-b-0 shadow-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="p-4 border-b md:border-b-0 md:border-r border-background text-xs font-medium">
                            Montag<br />Dienstag<br />Mittwoch<br />Donnerstag<br />Freitag<br />Samstag<br />Sonntag
                        </div>
                        <div className="p-4 text-xs font-medium">
                            07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />07:00 – 20.00 Uhr<br />nach Absprache<br />nach Absprache
                        </div>
                    </div>
                </div>
                <div className="bg-white border-x border-background border-b-0 p-2 text-xs font-medium shadow-lg">
                    Zentrale Aufnahme von Klient:innen und Patient:innen
                </div>
                <div className="bg-white rounded-b-2xl border border-background p-4 text-xs font-medium shadow-lg">
                    <span className="text-black">Tel: 0731/ XXXX</span><br />
                    <span className="text-black">Mail: kontakt@psydot.de</span>
                </div>
            </div> */}
        </div>
    );
}

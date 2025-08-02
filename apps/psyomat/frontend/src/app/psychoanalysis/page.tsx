import React from "react";
import { Metadata } from "next";
import { PButton } from "@components/button/button";

export const metadata: Metadata = {
    title: "Psychoanalyse - Ursprünge, Grundlagen und therapeutische Anwendung",
    description:
        "Die Psychoanalyse ist eine Therapieform und Theorie der menschlichen Psyche, die von Sigmund Freud im späten 19. und frühen 20. Jahrhundert entwickelt wurde. Sie konzentriert sich auf das Unbewusste und die Rolle von verborgenen Trieben und Konflikten in unserem Verhalten und unseren Emotionen. In diesem Artikel werden die Ursprünge und Grundlagen der Psychoanalyse sowie ihre therapeutische Anwendung zur Aufdeckung und Lösung psychischer Probleme detailliert beschrieben.",
    keywords: "Psychoanalyse, Ursprünge, Grundlagen, therapeutische Anwendung",
    openGraph: {
        title: "Psychoanalyse - Ursprünge, Grundlagen und therapeutische Anwendung",
        description:
            "Die Psychoanalyse ist eine Therapieform und Theorie der menschlichen Psyche, die von Sigmund Freud im späten 19. und frühen 20. Jahrhundert entwickelt wurde. Sie konzentriert sich auf das Unbewusste und die Rolle von verborgenen Trieben und Konflikten in unserem Verhalten und unseren Emotionen. In diesem Artikel werden die Ursprünge und Grundlagen der Psychoanalyse sowie ihre therapeutische Anwendung zur Aufdeckung und Lösung psychischer Probleme detailliert beschrieben.",
        type: "website",
        url: "/psychoanalyse",
    },
    twitter: {
        card: "summary_large_image",
        title: "Psychoanalyse - Ursprünge, Grundlagen und therapeutische Anwendung",
        description:
            "Die Psychoanalyse ist eine Therapieform und Theorie der menschlichen Psyche, die von Sigmund Freud im späten 19. und frühen 20. Jahrhundert entwickelt wurde. Sie konzentriert sich auf das Unbewusste und die Rolle von verborgenen Trieben und Konflikten in unserem Verhalten und unseren Emotionen. In diesem Artikel werden die Ursprünge und Grundlagen der Psychoanalyse sowie ihre therapeutische Anwendung zur Aufdeckung und Lösung psychischer Probleme detailliert beschrieben.",
    },
};

const Psychoanalyse = () => {
    return (
        <>
            <div className="bg-[#F8F9FA] pt-[52px] md:pt-[53px]">
                <div className="m-auto max-w-[1440px] px-[16px] pb-[60px] pt-[40px] text-center md:px-0 md:pt-[56px]">
                    <h1 className="mb-[12px] text-[30px] font-bold text-[#282828] md:text-[38px]">Psychoanalyse</h1>
                    <p className="m-auto text-base font-semibold text-[#EA3B4A]">
                        Psychoanalyse: Ursprünge, Grundlagen und therapeutische Anwendung
                    </p>
                    <div className="mt-[48px] flex justify-center">
                        <PButton
                            text="Mehr erfahren"
                            href="/"
                            classname="py-[8px] px-[16px] text-base font-medium"
                            chvron={false}
                        />
                    </div>
                </div>
            </div>

            <div className="m-auto max-w-[1440px]">
                <div className="my-[40px] max-w-[800px] px-[16px] md:my-[80px] md:px-[28px] lg:px-[56px]">
                    <div>
                        <h1 className="text-[28px] font-bold text-[#212121] md:text-[36px]">
                            Einleitung in die Psychoanalyse
                        </h1>
                        <p className="my-[16px] text-base text-[#646464]">
                            Die Psychoanalyse ist eine Therapieform und Theorie der menschlichen Psyche, die von Sigmund
                            Freud im späten 19. und frühen 20. Jahrhundert entwickelt wurde. Sie konzentriert sich auf
                            das Unbewusste und die Rolle von verborgenen Trieben und Konflikten in unserem Verhalten und
                            unseren Emotionen. In diesem Artikel werden die Ursprünge und Grundlagen der Psychoanalyse
                            sowie ihre therapeutische Anwendung zur Aufdeckung und Lösung psychischer Probleme
                            detailliert beschrieben.
                        </p>
                    </div>
                    <h1 className="mb-[8px] mt-[40px] text-[28px] font-bold text-[#282828] md:mt-[56px] md:text-[36px]">
                        Ursprünge der Psychoanalyse
                    </h1>
                    <div>
                        <h4 className="py-[12px] text-[24px] font-bold text-[#282828] md:text-[28px]">Sigmund Freud</h4>
                        <p className="text-base font-normal text-[#646464]">
                            Sigmund Freud, ein österreichischer Neurologe, gilt als der Begründer der Psychoanalyse.
                            Freud entwickelte seine Theorien durch die Behandlung von Patienten mit Hysterie, einer
                            damals weit verbreiteten psychischen Störung. Er stellte fest, dass viele seiner Patienten
                            von unbewussten Konflikten geplagt waren, die ihre Symptome verursachten, und entwickelte
                            die psychoanalytisches Denken als Methode zur Erforschung und Behandlung dieser Konflikte.
                        </p>
                    </div>
                    <div>
                        <h4 className="mb-[12px] mt-[40px] text-[24px] font-bold text-[#282828] md:mt-[56px] md:text-[28px]">
                            Die Entstehung der Psychoanalyse
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Die Psychoanalyse entstand aus Freuds Arbeit mit Hypnose und der Entdeckung der freien
                            Assoziation, einer Technik, bei der Patienten ihre Gedanken ohne Zensur oder Kontrolle
                            ausdrücken. Freud glaubte, dass diese Methode dazu beitragen könnte, verdrängte Erinnerungen
                            und Wünsche ans Licht zu bringen und somit den Patienten helfen würde, ihre psychischen
                            Probleme zu lösen.
                        </p>
                    </div>
                </div>
            </div>

            <div className="m-auto max-w-[1440px]">
                <div className="md :my-[80px] my-[40px] max-w-[800px] px-[16px] md:px-[28px] lg:px-[56px]">
                    <h1 className="md :text-[36px] md :mt-[56px] mb-[8px] mt-[40px] text-[28px] font-bold text-[#282828]">
                        Grundlagen der Psychoanalyse
                    </h1>
                    <div className="m-[10px_0_12px_0]">
                        <h4 className="md :text-[28px] p-[10px_0px_12px_0px] text-[24px] font-bold text-[#282828]">
                            Sigmund Freud
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Freud glaubte, dass das Unbewusste eine entscheidende Rolle bei der Entstehung psychischer
                            Störungen und menschlichem Verhalten spielt. Das Unbewusste enthält verdrängte Wünsche,
                            Ängste und Erinnerungen, die aus dem Bewusstsein verbannt wurden, aber dennoch einen starken
                            Einfluss auf unser Verhalten ausüben können.
                        </p>
                    </div>
                    <div className="md :mt-[56px] mt-[40px]">
                        <h4 className="md :text-[28px] p-[10px_0px_12px_0px] text-[24px] font-bold text-[#282828]">
                            Die Struktur der Psyche
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Freud teilte die menschliche Psyche in drei Instanzen auf: das Es, das Ich und das Über-Ich.
                        </p>
                    </div>
                    <div className="md :mt-[56px] mt-[40px]">
                        <h4 className="md :text-[28px] p-[10px_0px_12px_0px] text-[24px] font-bold text-[#282828]">
                            Es
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Das Es ist die Quelle unserer Triebe und Wünsche und repräsentiert die unbewussten,
                            primitiven und biologischen Bedürfnisse wie Hunger, Durst und sexuelle Lust. Es ist von
                            Geburt an vorhanden und folgt dem Lustprinzip, indem es nach sofortiger Befriedigung seiner
                            Bedürfnisse sucht, ohne Rücksicht auf Realität oder Moral.
                        </p>
                    </div>
                    <div className="md :mt-[56px] mt-[40px]">
                        <h4 className="md :text-[28px] p-[10px_0px_12px_0px] text-[24px] font-bold text-[#282828]">
                            Ich
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Das Ich ist das bewusste Selbst, das sich während der Kindheit entwickelt. Es vermittelt
                            zwischen dem Es und der äußeren Welt und folgt gemäß der Psychoanalyse dem Realitätsprinzip.
                            Das Ich versucht, die Bedürfnisse des Es auf sozial akzeptable Weise zu erfüllen, ohne die
                            Realität oder die Forderungen des Über-Ichs zu ignorieren.
                        </p>
                    </div>
                    <div className="md :mt-[56px] mt-[40px]">
                        <h4 className="md :text-[28px] p-[10px_0px_12px_0px] text-[24px] font-bold text-[#282828]">
                            Über-Ich
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Das Über-Ich repräsentiert unsere moralischen Werte und Ideale und entwickelt sich aus den
                            Erziehungs- und Sozialisationsprozessen in der Kindheit. Es besteht aus zwei Teilen: dem
                            Gewissen, das unsere inneren Verhaltensregeln und die Fähigkeit zur Selbstkritik
                            repräsentiert, und dem Ideal-Ich, das das Bild eines perfekten Selbst darstellt, nach dem
                            wir streben. Das Über-Ich kann manchmal unrealistische Erwartungen an das Ich stellen und zu
                            Schuld- oder Minderwertigkeitsgefühlen führen.
                        </p>
                    </div>
                    <h1 className="md :text-[36px] md :mt-[56px] mb-[8px] mt-[40px] text-[28px] font-bold text-[#282828]">
                        Psychoanalyse & Psychoanalytische Therapie
                    </h1>
                    <div>
                        <h4 className="md :text-[28px] p-[10px_0px_12px_0px] text-[24px] font-bold text-[#282828]">
                            Grundlegende Techniken
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Die psychoanalytische Therapie verwendet verschiedene Techniken, um unbewusste Konflikte und
                            Verdrängungen aufzudecken und zu lösen. Dazu gehören die freie Assoziation, bei der der
                            Patient seine Gedanken ohne Zensur oder Kontrolle äußert, die Traumanalyse, bei der Träume
                            als Weg zum Unbewussten interpretiert werden, und die Übertragung, bei der der Patient
                            unbewusste Gefühle und Konflikte auf den Therapeuten projiziert. Die psychoanalytische
                            Therapie basiert auf der Psychoanalyse.
                        </p>
                    </div>
                    <div className="md :mt-[56px] mt-[40px]">
                        <h4 className="md :text-[28px] p-[10px_0px_12px_0px] text-[24px] font-bold text-[#282828]">
                            Die Rolle des Therapeuten
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Der Psychoanalytiker hat die Aufgabe, die verborgenen Bedeutungen hinter den Worten und
                            Handlungen des Patienten zu erkennen und ihm dabei zu helfen, diese Einsichten in sein
                            Bewusstsein zu integrieren. Dazu gehört auch die Gegenübertragung, bei der der Therapeut
                            seine eigenen unbewussten Reaktionen auf den Patienten erkennt und versteht, um eine
                            effektive Therapie zu gewährleisten.
                        </p>
                    </div>
                    <div className="md :mt-[56px] mt-[40px]">
                        <h4 className="md :text-[36px] p-[10px_0px_12px_0px] text-[28px] font-bold text-[#282828]">
                            Fazit zur Psychoanalyse
                        </h4>
                        <p className="text-base font-normal text-[#646464]">
                            Die Psychoanalyse ist eine einflussreiche Theorie der menschlichen Psyche und Therapieform,
                            die tiefgreifende Einblicke in das Unbewusste und die menschliche Natur bietet. Obwohl sie
                            seit ihrer Einführung kontrovers diskutiert wurde, hat sie den Weg für viele andere
                            Therapieformen geebnet und bleibt ein wichtiger Bestandteil der modernen psychologischen
                            Praxis.
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-[#F8F9FA]">
                <div className="m-auto flex max-w-[1440px] flex-col gap-[32px] lg:flex-row">
                    <div className="my-0 p-[40px_16px_40px_16px] md:p-[56px_0px_56px_28px] lg:p-[56px_0px_56px_56px]">
                        <h1 className="md :text-[36px] md :leading-[50px] md :max-w-[621px] max-w-[500px] text-[28px] font-bold leading-[30px] text-[#363F4A]">
                            Psy-o-mat®
                        </h1>
                        <p className="max-w-[680px] py-[16px] text-base font-normal text-[#6F7680]">
                            Mit dem Psy-o-mat® ermitteln Sie die Passung zu den verschiedenen Richtlinienverfahren, in
                            denen Sie Ihre psychotherapeutische Aus- oder Weiterbildung absolvieren können.
                        </p>
                        <PButton
                            text="Mehr erfahren"
                            href="/"
                            classname="py-[8px] px-[16px] text-base font-medium mt-2"
                            chvron={false}
                        />
                    </div>
                </div>
            </div>
        </>
    );
};

export default Psychoanalyse;

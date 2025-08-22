import { Card } from "@repo/ui-shadcn/card";
import { Mail, FileText, Phone, Clock, Headset } from "lucide-react";

function ContactSection() {
    return (
        <Card className={"bg-background p-8"}>
            <div className={"space-y-6 text-center"}>
                <div className={"flex items-center justify-between"}>
                    <h1 className={"text-primary-text font-serif text-2xl font-bold"}>Kontakt aufnehmen</h1>
                    <Headset className={"text-primary h-16 w-16"} />
                </div>

                <p className={"text-secondary-text text-paragraph text-left"}>
                    Sie erreichen uns auf dem Weg, der für Sie am bequemsten ist:
                </p>
                <div className={"grid gap-6 text-left"}>
                    <div className={"flex items-start gap-4"}>
                        <FileText className={"text-primary-text mt-1 h-8 w-8 shrink-0"} />
                        <div>
                            <h2 className={"text-primary-text text-paragraph"}>Kontaktformular</h2>
                            <p className={"text-secondary-text"}>
                                Nutzen Sie das Formular unten, um schnell und unkompliziert einen Termin anzufragen.
                            </p>
                        </div>
                    </div>
                    <div className={"flex items-start gap-4"}>
                        <Mail className={"text-primary-text mt-1 h-8 w-8 shrink-0"} />
                        <div>
                            <h2 className={"text-primary-text text-paragraph"}>E-Mail</h2>
                            <p className={"text-secondary-text"}>
                                Schreiben Sie uns jederzeit an:{" "}
                                <a href={"mailto:kontakt@rotter-kollegen.de"} className={"font-bold"}>
                                    kontakt@rotter-kollegen.de
                                </a>
                            </p>
                        </div>
                    </div>
                    <div className={"flex items-start gap-4"}>
                        <Phone className={"text-primary-text mt-1 h-8 w-8 shrink-0"} />
                        <div>
                            <h2 className={"text-primary-text text-paragraph"}>Telefon</h2>
                            <p className={"text-secondary-text"}>
                                Rufen Sie uns an unter:{" "}
                                <a href={"tel:+4915222449765"} className={"font-bold"}>
                                    +49 1522 244 9765
                                </a>
                            </p>
                            <div className={"text-secondary-text mt-1 flex items-center gap-2"}>
                                <Clock className={"h-5 w-5"} />
                                <span>Telefonisch erreichbar: Mo – Mi, 13:00 – 14:00 Uhr</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Card>
    );
}

export { ContactSection };

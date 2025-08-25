import { Clock } from "lucide-react";

const Contact4 = () => {
    return (
        <section>
            <div className={"grid gap-4 md:grid-cols-3 md:gap-8"}>
                <div className={"flex flex-col justify-between gap-6 rounded-lg border p-6"}>
                    <div className={"space-y-4"}>
                        <h2 className={"text-primary-text text-paragraph"}>Kontaktformular</h2>
                        <p className={"text-secondary-text text-paragraph"}>
                            Nutzen Sie das Formular unten, um schnell und unkompliziert einen Termin anzufragen.
                        </p>
                    </div>
                </div>
                <div className={"flex flex-col justify-between gap-6 rounded-lg border p-6"}>
                    <div className={"space-y-4"}>
                        <h2 className={"text-primary-text text-paragraph"}>E-Mail</h2>
                        <div>
                            <p className={"text-secondary-text text-paragraph"}>Schreiben Sie uns jederzeit an:</p>
                            <p className={"text-secondary-text text-paragraph"}>kontakt@rotter-kollegen.de</p>
                        </div>
                    </div>
                </div>
                <div className={"flex flex-col justify-between gap-6 rounded-lg border p-6"}>
                    <div className={"space-y-4"}>
                        <h2 className={"text-primary-text text-paragraph"}>Telefon</h2>
                        <div>
                            <p className={"text-secondary-text text-paragraph"}>Rufen Sie uns an unter:</p>
                            <p className={"text-secondary-text text-paragraph"}>+49 1522 244 9765</p>
                        </div>
                    </div>
                    <div className={"text-primary-text text-md mt-1 flex items-center gap-2"}>
                        <Clock className={"h-5 w-5"} />
                        <span>Telefonisch erreichbar: Mo &ndash; Mi, 13:00 &ndash; 14:00 Uhr</span>
                    </div>
                </div>
            </div>
        </section>
    );
};
export { Contact4 };

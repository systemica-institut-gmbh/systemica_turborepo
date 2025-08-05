import React from "react";

function EmergencySection() {
    return (
        <div className={"mt-16 space-y-4 border-l-4 border-[#EF3A5733] bg-[#EF3A571A] p-4"}>
            <h3 className={"mb-2 font-serif text-2xl font-bold text-[#EF3A57] opacity-80"}>
                Akute Notfälle und Krisen
            </h3>
            <p className={"text-paragraph text-[#EF3A57] opacity-80"}>
                In akuten psychischen Notfällen oder Krisen können Sie sich auch an die Krisendienste oder die
                Telefonseelsorge unter der{" "}
                <a href={"tel:+08001110111"} className={"font-semibold"}>
                    +0800 111 0 111
                </a>{" "}
                oder der{" "}
                <a href={"tel:+08001110111"} className={"font-semibold"}>
                    +0800 111 0 222
                </a>{" "}
                wenden. Zusätzlich erhalten Sie über die 112 unmittelbar Hilfe.
            </p>
        </div>
    );
}

export { EmergencySection };

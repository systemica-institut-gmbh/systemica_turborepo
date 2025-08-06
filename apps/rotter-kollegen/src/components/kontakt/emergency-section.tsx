import { Card } from "@repo/ui-shadcn/card";

function EmergencySection() {
    return (
        <Card className={"mt-auto rounded-2xl border-[#EF3A5733] bg-[#EF3A571A] p-6"}>
            <h3 className={"text-paragraph font-medium text-[#EF3A57] opacity-80"}>Akute Notfälle und Krisen</h3>
            <p className={"text-paragraph text-[#EF3A57] opacity-80"}>
                In akuten psychischen Notfällen oder Krisen können Sie sich auch an die Krisendienste oder die
                Telefonseelsorge unter der <a href={"tel:+08001110111"}>+0800 111 0 111</a> oder der{" "}
                <a href={"tel:+08001110111"}>+0800 111 0 222</a> wenden. Zusätzlich erhalten Sie über die 112
                unmittelbar Hilfe.
            </p>
        </Card>
    );
}

export { EmergencySection };

import { BlogType } from "@interfaces/index";

export const getAllBlogData = (): {
    url: string;
    blog: BlogType;
}[] => {
    const context = (require as any).context("../app/(Blog)", true, /data\.tsx$/);

    return context.keys().map((key: any) => ({
        url: key.replace(/data\.tsx$/, ""),
        blog: context(key).blog,
    }));
};

export const getRandomBlogDate = () => {
    const start = new Date("2023-01-01");
    const end = new Date();
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));

    return date;
};

export const formatDate = (date: Date) => {
    return date.toLocaleDateString("de-DE", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
};

export const submissionEmailMap = {
    approbation: "ausbildung@systemica-institut.de",
    fachpsychotherapie: "weiterbildung@systemica-institut.de",
    default: "kontakt@systemica-institut.de",
};

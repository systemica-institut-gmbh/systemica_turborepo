import { CarouselDateCardType } from "@interfaces/index";
import { getAllBlogData } from "@utils/lib";

export const carouselCards: CarouselDateCardType[] = getAllBlogData().map(({ blog, url }) => {
    return {
        type: "date",
        title: blog.title,
        description: blog.previewText,
        date: blog.date,
        link: url,
    };
});

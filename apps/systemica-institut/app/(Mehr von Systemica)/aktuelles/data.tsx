import { getAllBlogData } from '@/utils/lib';

export const blogsData = getAllBlogData()
  .map(({ blog, url }) => ({
    image: blog.mainSection?.image || '',
    title: blog.title,
    date: blog.date,
    link: url,
  }))
  .sort((a, b) => {
    return b.date.getTime() - a.date.getTime();
  });

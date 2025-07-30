"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import MainBlueSection from "@components/custom/MainBlueSection";
import linkIcon from "@/public/images/icons/link.png";
import { metroFont } from "@utils/fonts";
import { BlogType } from "@interfaces/index";

import sabinaHaaseImg from "@/public/images/people/sabina-haase.png";
import { formatDate } from "@utils/lib";

const BlogTemplate = ({ blog }: { blog: BlogType }) => {
    const [copySuccess, setCopySuccess] = useState("");

    const copyToClipboard = () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
            setCopySuccess("kopiert!");
            setTimeout(() => setCopySuccess(""), 2000);
        });
    };

    return (
        <>
            <div className="-mt-8 w-screen overflow-x-hidden sm:-mt-8">
                <div className="h-[30vw] max-h-[500px] min-h-[230px] w-screen overflow-hidden">
                    <Image
                        src={blog.mainSection.image || blog.coverImage}
                        alt={blog.title}
                        className="h-full w-full object-cover object-right"
                    />
                </div>

                <section className="mx-auto mt-10 flex w-fit max-w-3xl flex-col gap-5 text-center md:mt-16">
                    <span>{formatDate(blog.date)}</span>
                    <h1 className={`px-4 text-2xl font-bold text-[#363f4a] md:text-4xl ${metroFont.className}`}>
                        {blog.title}
                    </h1>
                    <h3 className={`-mt-2 text-lg font-[500]`}>{blog.subTitle}</h3>

                    <div className="mx-auto flex w-fit items-center gap-3">
                        {blog.socialLinks.map((link, index) => (
                            <Link href={link.url} target="_blank" key={index}>
                                <Image src={link.icon} alt={link.text} className="h-auto w-4" />
                            </Link>
                        ))}
                        <span
                            className="copy-link cursor-pointer"
                            onClick={copyToClipboard}
                            title={copySuccess ? "Kopiert!" : "Link kopieren"}
                        >
                            <Image src={linkIcon} alt={"Link"} className="h-auto w-4" />
                        </span>
                    </div>

                    <span className={`h-3 text-sm text-green-500 ${copySuccess ? "opacity-100" : "opacity-0"}`}>
                        {copySuccess}
                    </span>
                </section>

                <section className="mx-auto my-10 flex max-w-3xl flex-col gap-6 p-4 md:my-16">
                    <h2 className={`text-2xl font-bold text-[#363f4a] md:text-3xl ${metroFont.className}`}>
                        {blog.mainSection.title}
                    </h2>
                    <p>{blog.mainSection.text}</p>

                    <div className="mt-10 h-[30rem] overflow-hidden rounded-md">
                        {blog.mainSection.image && (
                            <Image
                                src={blog.mainSection.image}
                                alt={blog.mainSection.title as string}
                                className="h-full w-full object-cover"
                            />
                        )}
                    </div>
                    {blog.mainImageCaption && <span className="text-left text-sm">{blog.mainImageCaption}</span>}
                </section>

                <section className="bg-[#007576] py-10">
                    <MainBlueSection section={blog.mainBlueSection} colors="bg-[#007576] text-[#fff]" />
                </section>

                <section className="mx-auto my-10 max-w-3xl md:my-20">
                    {blog.paragraphs.map((paragraph, index) => (
                        <div key={index} className="p-4">
                            <h2 className="text-2xl font-bold text-[#363f4a] md:text-3xl">{paragraph.title}</h2>

                            <p className="mt-4">{paragraph.text}</p>
                        </div>
                    ))}
                </section>

                <section className="mx-auto max-w-3xl p-4">
                    <h2 className="mb-4 text-2xl font-bold text-[#363f4a] md:text-3xl">Kontakt</h2>

                    <div className="flex gap-3 rounded-xl bg-[#f2f4f5] p-4 pb-0 pr-0">
                        <div className="text-sm md:text-lg">
                            <h4 className="text-lg font-bold text-[#363f4a]">
                                {/* {blog.sectionCard.personName} */}
                                Frau Haase
                            </h4>
                            <p className="mt-2">{blog.sectionCard.text}</p>

                            <div className="my-5 grid gap-2">
                                {blog.sectionCard.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.href}
                                        className="flex items-center justify-start gap-4"
                                    >
                                        <span>
                                            <Image src={link.icon} alt={link.altText} />
                                        </span>
                                        <span className="text-[#1e9091]">{link.text}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="self-end">
                            {blog.sectionCard.image && (
                                <Image
                                    // src={blog.sectionCard.image}
                                    src={sabinaHaaseImg}
                                    alt={blog.sectionCard.personName as string}
                                    className="object-contain"
                                />
                            )}
                        </div>
                    </div>

                    <section className="mx-auto my-10 max-w-3xl md:my-16">
                        <hr className="my-14" />

                        <div className="mx-auto flex w-fit items-center gap-3">
                            {blog.socialLinks.map((link, index) => (
                                <Link href={link.url} target="_blank" key={index}>
                                    <Image src={link.icon} alt={link.text} className="h-auto w-4" />
                                </Link>
                            ))}
                            <span
                                className="copy-link cursor-pointer"
                                onClick={copyToClipboard}
                                title={copySuccess ? "Kopiert!" : "Link kopieren"}
                            >
                                <Image src={linkIcon} alt={"Link"} className="h-auto w-4" />
                            </span>
                        </div>
                    </section>
                </section>
            </div>
        </>
    );
};

export default BlogTemplate;

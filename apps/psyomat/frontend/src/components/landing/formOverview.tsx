"use client";

import { useEffect, useRef, useState } from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { PButton } from "@components/button/button";

const FormOverView = () => {
    let slideData = [
        {
            description:
                "Die sozialdemographischen Fragen sind persönlichkeitsneutral und erheben neben dem Geschlecht und dem Alter bereits vorhandene Präferenzen für eine therapeutische Schule. Wir erheben die Informationen, um den Psy-o-mat® wissenschaftlich weiter zu entwickeln.",
            img: "/Assets/Images/slide1.png",
            title: "Sozialdemographische Fragen",
        },
        {
            description:
                "Der WOT besteht aus 18 Items, die denselben Würfel aus drei unterschiedlichen Perspektiven zeigen. Auf den Flächen des Würfels ist jeweils ein unterschiedliches und eindeutiges Symbol abgebildet. Unterhalb des dreidimensionalen Würfels befindet sich ein Würfelnetz. Die Aufgabe ist es zu entscheiden, ob das Würfelnetz dem darüber abgebildeten Würfel entspricht. Der WOT erfasst kognitives schlussfolgerndes Denken, das der wesentlichen Voraussetzung zum analytischen Denken in der Psychotherapie gleichkommt.",
            img: "/Assets/Images/slide2.png",
            title: "Würfelrotationstest (WOT)",
        },
        {
            description:
                "Der Persönlichkeitstest besteht aus 240 Items, die gemäß dem HEXACO-Modell entwickelt wurden. Die sechs Dimensionen sind Ehrlichkeit-Bescheidenheit, Emotionalität, Extraversion, Verträglichkeit, Gewissenhaftigkeit und Offenheit für Erfahrungen. Psychotherapeut:innen weisen in der Regel starke Ausprägungen auf den Domänen Ehrlichkeit-Bescheidenheit, Gewissenhaftigkeit und Verträglichkeit auf.",
            img: "/Assets/Images/slide3.png",
            title: "Persönlichkeitstest (gemäß HEXACO-Modell)",
        },
        {
            description:
                "Der TOF wurde unter Beteiligung zahlreicher erfahrener Vertreter:innen verschiedener psychotherapeutischer Verfahren entwickelt. Die 60 Items sollen dabei Ihrer Orientierung für die Wahl des passenden Richtlinienverfahrens dienen. Der TOF erfasst die verhaltenstherapeutische, systemische und psychodynamische Grundorientierung auf den jeweils vier folgenden Domänen: Menschenbild, Behandlungsmotiv und therapeutischer Fokus, Ätiologie und Pathologie, Therapeutisches Selbstverständnis und Haltung.",
            img: "/Assets/Images/slide4.png",
            title: "Therapieorientierungsfragebogen (TOF)",
        },
        {
            description:
                "Zum Abschluss erhalten Sie die Möglichkeit zur Evaluation des Psy-o-mat®. Zustätzlich erhalten Sie eine detaillierte Übersicht über Ihre Ergebnisse, die Sie sich auch als PDF herunterladen können. Wir freuen uns, wenn Sie unsere Partner und Sponsoren im Anschluss an die Bearbeitung des Psy-o-mat® besuchen.",
            img: "/Assets/Images/slide5.png",
            title: "Evaluation & Ergebnisdarstellung",
        },
    ];

    const [currentSlide, setCurrentSlide] = useState({ currentSlide: 0 });
    const [activeSlide, setActiveSlide] = useState(1);

    const sliderRef = useRef<any>(null);
    const sliderRef1 = useRef<any>(null);

    const handleSlideChange = (index: number) => {
        setCurrentSlide({ currentSlide: index });
    };

    const settingresponsive = {
        dots: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        speed: 2000,
        autoplaySpeed: 1800,
    };

    const settings = {
        dots: true,
        slidesToShow: 1,
        fade: true,
        slidesToScroll: 1,
        afterChange: handleSlideChange,
    };

    const goToNextSlide = () => {
        sliderRef1.current?.slickNext();
    };

    const handleClick = (index: number) => {
        sliderRef.current?.slickGoTo(index);
    };

    useEffect(() => {
        setActiveSlide(currentSlide.currentSlide + 1);
        const interval = setInterval(() => {
            sliderRef.current?.slickGoTo(currentSlide.currentSlide + 1);
        }, 2000);
        return () => clearInterval(interval);
    }, [currentSlide]);

    return (
        <div className="bg-[#FFF1DD]">
            <div className="m-auto max-w-[1440px] p-[20px] md:p-[28px] lg:p-[56px]">
                <div>
                    <h4 className="text-[30px] font-bold leading-[38px] text-[#282828] md:text-[38px] md:leading-[50px]">
                        Psy-o-mat® bearbeiten
                    </h4>
                    <p className="mt-[12px] max-w-2xl text-base font-normal leading-[24px] text-[#646464]">
                        Im Folgenden möchten wir Ihnen überblicksartig den Aufbau des Psy-o-mat® darstellen. Die
                        Bearbeitungszeit beträgt ca. 30 - 60 Minuten.
                    </p>

                    <div className="!w-full">
                        <div className="hidden w-full md:block">
                            {/* @ts-expect-error - react-slick types incompatible with React 19 */}
                            <Slider ref={sliderRef} {...settings}>
                                {slideData.map((data, index) => (
                                    <div key={index} className="mt-[30px] !flex gap-[10px] md:mt-[40px] 2xl:gap-[71px]">
                                        <ul className="">
                                            <li
                                                className={`mb-[10px] cursor-pointer text-[20px] font-normal hover:text-[#EA3B4A] md:mb-[24px] ${activeSlide === 1 ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                                onClick={() => handleClick(0)}
                                            >
                                                Sozialdemographische Fragen
                                            </li>
                                            <li
                                                className={`mb-[10px] cursor-pointer text-[20px] font-normal hover:text-[#EA3B4A] md:mb-[24px] ${activeSlide === 2 ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                                onClick={() => handleClick(1)}
                                            >
                                                Würfelrotationstest (WOT)
                                            </li>
                                            <li
                                                className={`mb-[10px] cursor-pointer text-[20px] font-normal hover:text-[#EA3B4A] md:mb-[24px] ${activeSlide === 3 ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                                onClick={() => handleClick(2)}
                                            >
                                                Persönlichkeitstest (gemäß HEXACO-Modell)
                                            </li>
                                            <li
                                                className={`mb-[10px] cursor-pointer text-[20px] font-normal hover:text-[#EA3B4A] md:mb-[24px] ${activeSlide === 4 ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                                onClick={() => handleClick(3)}
                                            >
                                                Therapieorientierungsfragebogen (TOF)
                                            </li>
                                            <li
                                                className={`mb-[10px] cursor-pointer text-[20px] font-normal hover:text-[#EA3B4A] md:mb-[24px] ${activeSlide === 5 ? "text-[#EA3B4A]" : "text-[#282828]"}`}
                                                onClick={() => handleClick(4)}
                                            >
                                                Evaluation & Ergebnisdarstellung
                                            </li>
                                        </ul>
                                        <div className="flex items-start gap-[30px] md:gap-0">
                                            <p className="relative max-w-[370px] text-[12px] text-[#646464] lg:max-w-[466px] lg:text-[15px]">
                                                {data.description}
                                                <span className="ml-[10px]">
                                                    wissenschaftlich weiter zu entwickeln.
                                                </span>
                                            </p>
                                            <Image
                                                width={1024}
                                                height={646}
                                                src={data.img}
                                                alt="mockup"
                                                className="max-w-[174px] lg:max-w-[300px] xl:max-w-[420px]"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </Slider>
                        </div>
                        <div className="relative block md:hidden">
                            {/* @ts-expect-error - react-slick types incompatible with React 19 */}
                            <Slider ref={sliderRef1} {...settingresponsive}>
                                <div className="flex flex-col items-start gap-[30px] md:gap-0 lg:flex-row">
                                    <h1 className="mx-[2px] pt-[20px] text-[20px] font-normal text-[#282828]">
                                        Sozialdemographische Fragen
                                    </h1>
                                    <p className="relative mx-[2px] max-w-[466px] pt-[12px] text-base font-normal leading-[24px] text-[#646464]">
                                        Die sozialdemographischen Fragen sind persönlichkeitsneutral und erheben neben
                                        dem Geschlecht und dem Alter bereits vorhandene Präferenzen für eine
                                        therapeutische Schule. Wir erheben die Informationen, um den Psy-o-mat®
                                        wissenschaftlich weiter zu entwickeln. wissenschaftlich weiter zu entwickeln.
                                    </p>
                                    <Image
                                        width={421}
                                        height={421}
                                        src="/Assets/Images/slide1.png"
                                        alt="mockup"
                                        className="m-auto w-[421px] pb-[20px] pt-[70px]"
                                    />
                                </div>
                                <div className="flex flex-col items-start gap-[30px] md:gap-0 lg:flex-row">
                                    <h1 className="mx-[2px] pt-[20px] text-[20px] font-normal text-[#282828]">
                                        Würfelrotationstest (WOT)
                                    </h1>
                                    <p className="relative mx-[2px] max-w-[466px] pt-[12px] text-base font-normal leading-[24px] text-[#646464]">
                                        Der WOT besteht aus 18 Items, die denselben Würfel aus drei unterschiedlichen
                                        Perspektiven zeigen. Auf den Flächen des Würfels ist jeweils ein
                                        unterschiedliches und eindeutiges Symbol abgebildet. Unterhalb des
                                        dreidimensionalen Würfels befindet sich ein Würfelnetz. Die Aufgabe ist es zu
                                        entscheiden, ob das Würfelnetz dem darüber abgebildeten Würfel entspricht. Der
                                        WOT erfasst kognitives schlussfolgerndes Denken, das der wesentlichen
                                        Voraussetzung zum analytischen Denken in der Psychotherapie gleichkommt.
                                    </p>
                                    <Image
                                        width={421}
                                        height={421}
                                        src="/Assets/Images/slide2.png"
                                        alt="mockup"
                                        className="m-auto w-[421px] pb-[20px] pt-[70px]"
                                    />
                                </div>
                                <div className="flex flex-col items-start gap-[30px] md:gap-0 lg:flex-row">
                                    <h1 className="mx-[2px] pt-[20px] text-[20px] font-normal text-[#282828]">
                                        Persönlichkeitstest (gemäß HEXACO-Modell)
                                    </h1>
                                    <p className="relative mx-[2px] max-w-[466px] pt-[12px] text-base font-normal leading-[24px] text-[#646464]">
                                        Der Persönlichkeitstest besteht aus 240 Items, die gemäß dem HEXACO-Modell
                                        entwickelt wurden. Die sechs Dimensionen sind Ehrlichkeit-Bescheidenheit,
                                        Emotionalität, Extraversion, Verträglichkeit, Gewissenhaftigkeit und Offenheit
                                        für Erfahrungen. Psychotherapeut:innen weisen in der Regel starke Ausprägungen
                                        auf den Domänen Ehrlichkeit-Bescheidenheit, Gewissenhaftigkeit und
                                        Verträglichkeit auf.
                                    </p>
                                    <Image
                                        width={421}
                                        height={421}
                                        src="/Assets/Images/slide3.png"
                                        alt="mockup"
                                        className="m-auto w-[421px] pb-[20px] pt-[70px]"
                                    />
                                </div>
                                <div className="flex flex-col items-start gap-[30px] md:gap-0 lg:flex-row">
                                    <h1 className="mx-[2px] pt-[20px] text-[20px] font-normal text-[#282828]">
                                        Therapieorientierungsfragebogen (TOF)
                                    </h1>
                                    <p className="relative mx-[2px] max-w-[466px] pt-[12px] text-base font-normal leading-[24px] text-[#646464]">
                                        Der TOF wurde unter Beteiligung zahlreicher erfahrener Vertreter:innen
                                        verschiedener psychotherapeutischer Verfahren entwickelt. Die 60 Items sollen
                                        dabei Ihrer Orientierung für die Wahl des passenden Richtlinienverfahrens
                                        dienen. Der TOF erfasst die verhaltenstherapeutische, systemische und
                                        psychodynamische Grundorientierung auf den jeweils vier folgenden Domänen:
                                        Menschenbild, Behandlungsmotiv und therapeutischer Fokus, Ätiologie und
                                        Pathologie, Therapeutisches Selbstverständnis und Haltung.
                                    </p>
                                    <Image
                                        width={421}
                                        height={421}
                                        src="/Assets/Images/slide4.png"
                                        alt="mockup"
                                        className="m-auto w-[421px] pb-[20px] pt-[70px]"
                                    />
                                </div>
                                <div className="flex flex-col items-start gap-[30px] md:gap-0 lg:flex-row">
                                    <h1 className="mx-[2px] pt-[20px] text-[20px] font-normal text-[#282828]">
                                        Evaluation & Ergebnisdarstellung
                                    </h1>
                                    <p className="relative mx-[2px] max-w-[466px] pt-[12px] text-base font-normal leading-[24px] text-[#646464]">
                                        Zum Abschluss erhalten Sie die Möglichkeit zur Evaluation des Psy-o-mat®.
                                        Zustätzlich erhalten Sie eine detaillierte Übersicht über Ihre Ergebnisse, die
                                        Sie sich auch als PDF herunterladen können. Wir freuen uns, wenn Sie unsere
                                        Partner und Sponsoren im Anschluss an die Bearbeitung des Psy-o-mat® besuchen.
                                    </p>
                                    <Image
                                        width={421}
                                        height={421}
                                        src="/Assets/Images/slide5.png"
                                        alt="mockup"
                                        className="m-auto w-[421px] pb-[20px] pt-[70px]"
                                    />
                                </div>
                            </Slider>
                            <button className="absolute right-0 top-[50%] rounded-full bg-[#F8F9FA] p-[5px] text-[30px] focus:outline-none focus:ring-0">
                                <MdKeyboardArrowRight onClick={goToNextSlide} />
                            </button>
                        </div>
                    </div>
                    <div className="m-auto mt-[10px] flex items-center justify-center md:mt-[55px] md:justify-between xl:m-0">
                        <PButton
                            text="Psy-o-mat® starten"
                            href={"/multistep-form"}
                            classname="py-[8px] px-[16px] text-base font-medium"
                            chvron={true}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
export default FormOverView;

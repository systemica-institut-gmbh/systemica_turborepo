"use client";

import React, { useEffect, useState } from "react";
import Cookies from "js-cookie";
import ReactGA from "react-ga";

const CookieConsent = () => {
    const [show, setShow] = useState<string | null>(null);

    useEffect(() => {
        setShow(sessionStorage.getItem("psyomat"));
        if (Cookies.get("psyomat") === "") {
            sessionStorage.clear();
            setShow(null);
        }
    }, []);

    const setCookie = (value: string) => {
        Cookies.set("psyomat", value, { expires: 7 });
        sessionStorage.setItem("psyomat", value);
        setShow(value);
        if (value === "accepted") {
            ReactGA.set({ dimension1: "Consented" }); // Update custom dimension in Google Analytics when user consents
        } else {
            ReactGA.set({ dimension1: "Not Consented" }); // Update custom dimension in Google Analytics when user rejects
        }
    };

    return (
        <div className="sticky bottom-0 left-0 z-[9999999] w-full bg-[#A32933]">
            {show === null && (
                <div className="m-auto max-w-[1440px]">
                    <div className="p-[20px_20px] md:p-[20px_56px] lg:p-[24px_0px_24px_56px]">
                        <h2 className="text-[24px] font-bold text-[#FFFFFF]">Psy-o-mat® schätzt die Privatsphäre.</h2>
                        <p className="mt-[8px] max-w-[390px] text-[14px] font-normal text-[#FFFFFF]">
                            Cookies ermöglichen uns zu merken, ob Nutzer:innen bereits einmal hier waren und
                            Nutzungsstatistiken zu erheben.
                        </p>
                        <div className="mt-[16px] flex flex-wrap items-center gap-[16px]">
                            <button
                                onClick={() => setCookie("accepted")}
                                className="items-center rounded-full bg-[#EA3B4A] px-[16px] py-[8px] text-base font-normal text-[#fff] focus:outline-none focus:ring-0"
                            >
                                Cookies akzeptieren
                            </button>
                            <button
                                onClick={() => setCookie("rejected")}
                                className="items-center rounded-full bg-[#EA3B4A] px-[16px] py-[8px] text-base font-normal text-[#fff] focus:outline-none focus:ring-0"
                            >
                                Cookies ablehnen
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CookieConsent;

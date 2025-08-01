"use client";

import React, { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import Link from "next/link";
import Headerline from "@components/headerline/headerLine";
import { PButton } from "@components/button/button";
import { NavbarIcon } from "@utils/svg";
import Sidebar from "@components/sidebar";

const Header = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div>
            <div className="relative z-10 border-b-2 border-b-[#EA3B4A] bg-white">
                <nav className="m-auto flex max-w-[1440px] items-center justify-between px-[16px] py-[10px] md:px-[28px] md:py-[6px] lg:px-[56px]">
                    <div className="flex items-center gap-[16px] md:gap-[24px]">
                        <button
                            data-testid="sidebar-toggle"
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="focus:outline-none"
                        >
                            <NavbarIcon />
                        </button>
                        <Link href="/">
                            <h1 className="text-[28px] font-bold tracking-[-0.05em] text-[#282828] md:text-[32px]">
                                Psy-o-mat®
                            </h1>
                        </Link>
                    </div>
                    <div className="flex items-center justify-center text-center">
                        <PButton
                            text="Psy-o-mat® starten"
                            href={"/multistep-form"}
                            classname="py-[4px] px-[8px] text-base font-medium md:flex hidden"
                            chvron={true}
                        />
                        <PButton
                            text="Jetzt starten"
                            href={"/multistep-form"}
                            classname="py-[4px] px-[8px] text-base font-medium md:hidden"
                            chvron={true}
                        />
                    </div>
                </nav>
            </div>

            <Transition.Root show={sidebarOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={setSidebarOpen} style={{ margin: "200px" }}>
                    <Transition.Child
                        as={Fragment}
                        enter="transition-opacity ease-linear duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="transition-opacity ease-linear duration-300"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-[#00000080]" />
                    </Transition.Child>

                    <div className="fixed inset-0 flex overflow-y-scroll">
                        <Transition.Child
                            as={Fragment}
                            enter="transition ease-in-out duration-300 transform"
                            enterFrom="-translate-x-full"
                            enterTo="translate-x-0"
                            leave="transition ease-in-out duration-300 transform"
                            leaveFrom="translate-x-0"
                            leaveTo="-translate-x-full"
                        >
                            <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                                <Transition.Child
                                    as={Fragment}
                                    enter="ease-in-out duration-300"
                                    enterFrom="opacity-0"
                                    enterTo="opacity-100"
                                    leave="ease-in-out duration-300"
                                    leaveFrom="opacity-100"
                                    leaveTo="opacity-0"
                                >
                                    <div className="absolute left-full top-0 flex w-16 justify-center pt-5">
                                        <button type="button" className="" onClick={() => setSidebarOpen(false)}>
                                            <span className="sr-only">Close sidebar</span>
                                        </button>
                                    </div>
                                </Transition.Child>

                                {/* sidebar */}
                                <Sidebar />
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </Dialog>
            </Transition.Root>
            <Headerline />
        </div>
    );
};

export default Header;

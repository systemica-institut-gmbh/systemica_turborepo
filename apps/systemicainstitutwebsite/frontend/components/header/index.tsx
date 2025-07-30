"use client";

import { useState, ReactElement } from "react";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./mobileMenu";
import MenuLogo from "./MenuLogo";
import Profile from "./Profile";
import ModernMenuContent from "./ModernMenuContent";

const Header = () => {
    const [activeMenu, setActiveMenu] = useState<ReactElement[] | null>(null);

    return (
        <div className="relative">
            <div className="fixed left-0 top-0 z-20 w-screen bg-[#005859] text-white">
                <div className="relative flex h-14 max-w-6xl items-center justify-between p-4 sm:gap-10 md:m-auto md:h-auto md:px-3 md:py-[0.8rem]">
                    <MobileMenu />
                    <MenuLogo />
                    <DesktopMenu setActiveMenu={setActiveMenu} />
                    <Profile />
                </div>
            </div>
            {activeMenu && <ModernMenuContent activeMenu={activeMenu} setActiveMenu={setActiveMenu} />}
        </div>
    );
};

export default Header;

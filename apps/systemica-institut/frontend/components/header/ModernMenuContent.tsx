import { Dispatch, Fragment, SetStateAction, ReactElement } from "react";

const ModernMenuContent = ({
    activeMenu,
    setActiveMenu,
}: {
    activeMenu: ReactElement[];
    setActiveMenu: Dispatch<SetStateAction<ReactElement[] | null>>;
}) => {
    return (
        <section className="modern-menu fixed z-20 mt-[47px] hidden h-screen w-screen bg-black/30 text-[#363f4a] backdrop-blur-sm md:block">
            <div
                className="h-fit w-full bg-white"
                onMouseLeave={() => setActiveMenu(null)}
                onClick={() => setActiveMenu(null)}
            >
                <div className="mx-auto grid w-full max-w-6xl grid-cols-3 items-start justify-between gap-x-4 gap-y-6 px-4 py-12 text-sm leading-6 [&_h6]:mb-1">
                    {activeMenu.map((item, index) => (
                        <Fragment key={index}>{item}</Fragment>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ModernMenuContent;

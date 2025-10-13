import Link from "next/link";

const ProgressBarHeader = ({ percentage }: { percentage: number }) => {
    return (
        <div className="border-b-[2px] border-b-[#D6D8DC]">
            <div className="m-auto grid max-w-[1440px] items-center p-[5px_28px_8px_28px] md:grid-cols-3 md:p-[5px_28px_14px_28px] lg:p-[5px_56px_14px_98px]">
                <Link href="/">
                    <h1 className="p-[24px_0_8px] text-[28px] font-bold leading-[36px] text-[#282828] md:p-0 md:text-[32px]">
                        Psy-o-mat®
                    </h1>
                </Link>
                <h2 className="text-left text-lg font-semibold leading-[24px] text-[#565656] md:text-center md:text-[32px]">
                    {percentage}%
                </h2>
            </div>
            <div className="relative bottom-[-2px] h-[2px] bg-[#282828]" style={{ width: `${percentage}%` }} />
        </div>
    );
};

export default ProgressBarHeader;

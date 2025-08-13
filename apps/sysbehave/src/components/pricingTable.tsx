import React from "react";

interface PricingItem {
    code: string;
    description: string;
    unit: string;
    value: string;
    multiplier: string;
    fee: string;
}

interface PricingTableProps {
    items: PricingItem[];
    className?: string;
}

export default function PricingTable({ items, className = "" }: PricingTableProps) {
    return (
        <div className={`overflow-x-auto ${className}`}>
            <table className="border-border w-full border-collapse border">
                <thead>
                    <tr className="text-heading-text border-b-table-border-primary border-b-[3px] text-[17px]">
                        <th className="border-border border px-2 py-[9.5px] text-center font-bold">Ziffer</th>
                        <th className="border-border border px-2 py-[9.5px] text-left font-bold">Beschreibung</th>
                        <th className="border-border border px-2 py-[9.5px] text-center font-bold">Einheit</th>
                        <th className="border-border border px-2 py-[9.5px] text-center font-bold">Wert</th>
                        <th className="border-border border px-2 py-[9.5px] text-center font-bold">
                            Steigerungsfaktor
                        </th>
                        <th className="border-border border px-2 py-[9.5px] text-center font-bold">Honorar</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item, index) => (
                        <tr key={index} className="text-table-body bg-background text-[17px]">
                            <td className="border-border border px-2 py-[9.5px] text-center align-top">{item.code}</td>
                            <td className="border-border border px-2 py-[9.5px] text-left align-top">
                                {item.description}
                            </td>
                            <td className="border-border border px-2 py-[9.5px] text-center align-top">{item.unit}</td>
                            <td className="border-border border px-2 py-[9.5px] text-center align-top">{item.value}</td>
                            <td className="border-border border px-2 py-[9.5px] text-center align-top">
                                {item.multiplier}
                            </td>
                            <td className="border-border border px-2 py-[9.5px] text-center align-top">{item.fee}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

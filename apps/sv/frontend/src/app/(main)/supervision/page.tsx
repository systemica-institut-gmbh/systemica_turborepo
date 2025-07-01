"use client"

import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { format } from "date-fns";
import SupervisionsHeader from "@components/pages/supervision/header";
import axiosInstance from "@utils/axiosInstance";
import { SOMETHING_WRONG } from "@constants/index";
import SupervisionsTable from "@components/pages/supervision/table";
import { useRouter } from "next/navigation";
import { ErrorResponse } from "@app-types/api";
import {
    SupervisionItem,
    ApiSupervisee,
    ApiInvoiceItem,
    TransformedUser
} from "@app-types/supervision";

const Supervisions = () => {
    const router = useRouter();
    const [initialData, setInitialData] = useState<SupervisionItem[][]>([]);
    const [finalData, setFinalData] = useState<SupervisionItem[][]>([
        [
            { date: "2024-03-02T00:00:00.000Z", setting: "Gruppe", value: 1, total: 2, firstName: "Shweta", lastName: "S" },
            { date: "2024-03-02T00:00:00.000Z", setting: "Gruppe", value: 1, total: 2, firstName: "Shweta", lastName: "12423523" }
        ],
        [
            { date: "2024-03-14T00:00:00.000Z", setting: "Einzel", value: 1, total: 1, firstName: "Shweta", lastName: "S" },
            { date: "2024-03-14T00:00:00.000Z", setting: "Einzel", value: 0, total: 1, firstName: "Shweta", lastName: "12423523" }
        ],
    ]);
    const [error, setError] = useState<boolean>(false);

    const onSubmit = async (): Promise<false | void> => {
        try {
            if (JSON.stringify(initialData) === JSON.stringify(finalData)) {
                return false;
            }
            console.log('finalData', finalData)
            const payload = finalData
                ?.flatMap((nestedArray) =>
                    nestedArray
                        .filter(
                            (data) => data.value != 0 && data.value !== 0 && data.date
                        )
                        .map((data) => ({
                            value: data.value,
                            superviseeId: data.superviseeId,
                            date: format(new Date(data.date), "yyyy-MM-dd"),
                            setting: data.setting,
                        }))
                )
                .filter(Boolean);

            if (payload?.length > 0 && !error) {
                const transformedPayload = {
                    superviseeId: payload[0]?.superviseeId,
                    supervisionData: payload,
                };
                const response = await axiosInstance.post("/supervision", transformedPayload);
                if (response.status === 200) {
                    // router.reload();
                    await fetchData();
                    toast.success(response?.data?.message);
                } else {
                    toast.error(SOMETHING_WRONG);
                }
            }
        } catch (error) {
            const err = error as ErrorResponse;
            if (err?.response?.status === 401 || err?.response?.status === 403) {
                router.push("/login");
            } else if (err?.response?.data?.message) {
                toast.error(err?.response?.data?.message);
            } else {
                toast.error(SOMETHING_WRONG);
            }
        }
    };

    const fetchData = async (): Promise<void> => {
        try {
            const res = await axiosInstance.get(`/supervisee/all`);
            if (res?.status === 200 && res?.data?.data?.length > 0) {
                const response = await axiosInstance.get(`/supervision`);
                if (response?.status === 200) {
                    const invoiceData: ApiInvoiceItem[] = response?.data?.data;
                    const supervisee: ApiSupervisee[] = res?.data?.data;
                    const finalArray: SupervisionItem[][] = [];
                    if (invoiceData?.length > 0) {
                        const transformedArray: Record<string, TransformedUser[]> = invoiceData?.reduce((acc: Record<string, TransformedUser[]>, item: ApiInvoiceItem) => {
                            const dateKey = item.date + "-" + item?.setting; // Extract date from timestamp

                            // Check if the dateKey already exists in the accumulator
                            if (!acc[dateKey]) {
                                acc[dateKey] = [{
                                    setting: item.setting,
                                    date: item.date,
                                    total: parseInt(String(item.value)),
                                    value: item.value,
                                    superviseeId: {
                                        _id: item.superviseeId._id,
                                        firstName: item.superviseeId.firstName,
                                        lastName: item.superviseeId.lastName,
                                    },
                                }];
                            } else {
                                // If setting already exists, push the user to the existing setting
                                const settingArray = acc[dateKey];
                                if (settingArray?.[0]) {
                                    settingArray[0].total += parseInt(String(item.value));
                                }
                            }

                            return acc;
                        }, {});
                        // Loop through the transformedArray
                        for (const dateKey in transformedArray) {
                            if (transformedArray.hasOwnProperty(dateKey)) {
                                const settingArray = transformedArray[dateKey];
                                if (settingArray && settingArray[0]) {
                                    const firstSetting = settingArray[0];
                                    const resultArray: SupervisionItem[] = supervisee.map((item: ApiSupervisee) => {
                                        const userInSetting = settingArray.find(
                                            (sup: TransformedUser) => sup.superviseeId._id === item._id
                                        );

                                        return {
                                            superviseeId: item._id,
                                            firstName: item.firstName,
                                            lastName: item.lastName,
                                            date: firstSetting.date,
                                            setting: firstSetting.setting,
                                            value: userInSetting?.value || 0,
                                            total: firstSetting.total,
                                        };
                                    });
                                    finalArray.push(resultArray);
                                }
                            }
                        }
                        setFinalData(finalArray);
                        setInitialData(finalArray);
                    } else {
                        const resultArray: SupervisionItem[] = supervisee.map((item: ApiSupervisee) => {
                            return {
                                superviseeId: item._id,
                                firstName: item.firstName,
                                lastName: item.lastName,
                                date: "",
                                setting: "Einzel",
                                value: 0,
                                total: 0,
                            };
                        });
                        finalArray.push(resultArray);
                        setFinalData(finalArray);
                    }
                }
            } else {
                router.push("/supervisee");
            }
        } catch (error) {
            const err = error as ErrorResponse;
            if (err?.response?.status === 401 || err?.response?.status === 403) {
                router.push("/login");
            } else {
                // router.push("/landing");
            }
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="main-content user-content">
            <div className="user-main-content user-content-padding py-10 w-full flex flex-col items-center">
                <SupervisionsHeader onSubmit={onSubmit} error={error} />
                <SupervisionsTable
                    finalData={finalData}
                    setFinalData={setFinalData}
                    error={error}
                    setError={setError}
                />
            </div>
        </div>
    );
};

export default Supervisions;
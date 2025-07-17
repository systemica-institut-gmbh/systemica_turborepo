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
    const [finalData, setFinalData] = useState<SupervisionItem[][]>([]);
    const [error, setError] = useState<boolean>(false);

    const onSubmit = async (): Promise<false | void> => {
        try {
            if (JSON.stringify(initialData) === JSON.stringify(finalData)) {
                return false;
            }
            const payload = finalData
                ?.flatMap((nestedArray) =>
                    nestedArray
                        .filter(
                            (data) => data.value != 0 && data.value !== 0 && data.date
                        )
                        .map((data) => ({
                            value: String(data.value),
                            superviseeId: data.superviseeId,
                            date: format(new Date(data.date), "yyyy-MM-dd"),
                            setting: data.setting,
                        }))
                )
                .filter(Boolean);

            if (payload?.length > 0 && !error) {
                const response = await axiosInstance.post("/supervision-appointments", payload);
                if (response.status === 200) {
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
            const res = await axiosInstance.get(`/supervisee`);
            if (res?.status === 200 && res?.data?.data?.length > 0) {
                const response = await axiosInstance.get(`/supervision-appointments`);
                if (response?.status === 200) {
                    const invoiceData: ApiInvoiceItem[] = response?.data?.data;
                    const supervisee: ApiSupervisee[] = res?.data?.data;
                    const finalArray: SupervisionItem[][] = [];
                    if (invoiceData?.length > 0) {
                        // First, group by date-setting and collect all users for each group
                        const transformedArray: Record<string, TransformedUser[]> = invoiceData?.reduce((acc: Record<string, TransformedUser[]>, item: ApiInvoiceItem) => {
                            const dateKey = item.date + "-" + item?.setting; // Extract date from timestamp

                            // Check if the dateKey already exists in the accumulator
                            if (!acc[dateKey]) {
                                acc[dateKey] = [{
                                    setting: item.setting,
                                    date: item.date,
                                    total: Number(item.value),
                                    value: Number(item.value),
                                    superviseeId: {
                                        _id: item.superviseeId._id,
                                        firstName: item.superviseeId.firstName,
                                        lastName: item.superviseeId.lastName,
                                    },
                                }];
                            } else {
                                // If setting exists, add the user and update total
                                const settingArray = acc[dateKey];
                                settingArray.push({
                                    setting: item.setting,
                                    date: item.date,
                                    total: Number(item.value),
                                    value: Number(item.value),
                                    superviseeId: {
                                        _id: item.superviseeId._id,
                                        firstName: item.superviseeId.firstName,
                                        lastName: item.superviseeId.lastName,
                                    },
                                });
                                // Update total for all users in this group
                                settingArray.forEach(user => {
                                    user.total = settingArray.reduce((sum, curr) => sum + Number(curr.value), 0);
                                });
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
                                        // Find if this user has a value in this date-setting group
                                        const userInSetting = settingArray.find(
                                            (sup) => sup.superviseeId._id === item._id
                                        );

                                        return {
                                            superviseeId: item._id,
                                            firstName: item.firstName,
                                            lastName: item.lastName,
                                            date: firstSetting.date,
                                            setting: firstSetting.setting,
                                            value: userInSetting ? Number(userInSetting.value) : 0,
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
                router.push("/landing");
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
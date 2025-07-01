import { Box, Button, Grid, Typography } from "@mui/material";
import React, { createRef, useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { format } from "date-fns";
import axiosInstance from "@utils/axiosInstance";
import { SOMETHING_WRONG } from "@constants/index";
import ModelDialogue from "@ui-mui/modelDialogue";
import { useLoading } from "@context/loading.context";
import { useRouter } from "next/navigation";
import {
    InvoiceElement,
    InvoiceDate,
    ApiResponseData,
    DownloadResponse,
    ApiResponse,
    ErrorResponse,
    ClickOption
} from "@app-types/invoice";

const InvoicePage = (): React.JSX.Element => {
    const router = useRouter();
    const { setLoading } = useLoading();
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [clickedOption, setClickedOption] = useState<ClickOption>(null);
    const [zipList, setZipList] = useState<InvoiceElement[]>([
        {
            _id: '1',
            name: '01.07.25 Test 1',
            open: true,
            nameRef: createRef<HTMLInputElement>(),
            editRef: createRef<HTMLDivElement>(),
        },
        {
            _id: '2',
            name: '16.05.24 Test 2',
            open: true,
            nameRef: createRef<HTMLInputElement>(),
            editRef: createRef<HTMLDivElement>(),
        },
        {
            _id: '3',
            name: '23.01.24 Test 3',
            open: true,
            nameRef: createRef<HTMLInputElement>(),
            editRef: createRef<HTMLDivElement>(),
        },
        {
            _id: '4',
            name: '22.01.24 Test 4',
            open: true,
            nameRef: createRef<HTMLInputElement>(),
            editRef: createRef<HTMLDivElement>(),
        },
        {
            _id: '5',
            name: '28.11.23 - 01.12.23 Test 5',
            open: true,
            nameRef: createRef<HTMLInputElement>(),
            editRef: createRef<HTMLDivElement>(),
        },
    ]);
    const [invoiceDate, setInvoiceDate] = useState<InvoiceDate>({
        name: format(new Date(), "dd.MM.yy"),
        open: true,
    });

    async function fetchData(): Promise<void> {
        try {
            const response = await axiosInstance.get(`/getSummary`);
            const responseData = response.data as ApiResponseData;
            if (response.status === 200) {
                if (responseData?.supervision?.length === 0) {
                    router.push("/supervision");
                } else {
                    setLoading(false);
                    const modifiedList: InvoiceElement[] = responseData?.list?.map((item) => ({
                        ...item,
                        open: true,
                        nameRef: createRef<HTMLInputElement>(),
                        editRef: createRef<HTMLDivElement>(),
                    })) || [];

                    setZipList(modifiedList);
                    setInvoiceDate({
                        ...invoiceDate,
                        name: format(new Date(), "dd.MM.yy"),
                    });
                }
            } else {
                toast.error(SOMETHING_WRONG);
            }
        } catch (error: unknown) {
            const typedError = error as ErrorResponse;
            if (typedError?.response?.status === 401 || typedError?.response?.status === 403) {
                router.push("/login");
            } else if (typedError?.response?.data?.message) {
                setLoading(false);
                toast.error(typedError?.response?.data?.message);
            } else {
                setLoading(false);
                toast.error(SOMETHING_WRONG);
            }
        }
    }

    useEffect(() => {
        fetchData();
    }, []);

    const handleModalAgree = async (): Promise<void> => {
        try {
            setLoading(true);
            setIsOpen(!isOpen);
            if (clickedOption === 1) {
                const response = await axiosInstance.post(`/createInvoice`, {
                    name: invoiceDate?.name,
                });
                if (response.status === 200) {
                    fetchData();
                    toast.success(response.data?.message);
                }
            } else if (clickedOption === 2) {
                const response = await axiosInstance.post(`/testRun`);
                if (response.status === 200) {
                    const responseData = response.data as DownloadResponse;
                    const link = document.createElement("a");
                    link.href = "data:application/zip;base64," + responseData?.base64Pdf;
                    link.setAttribute("download", responseData?.fileName);
                    link.setAttribute("target", "_blank");
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    setLoading(false);
                }
            }
            setClickedOption(null);
        } catch (error: unknown) {
            const typedError = error as ErrorResponse;
            setClickedOption(null);
            setIsOpen(!isOpen);
            if (typedError?.response?.status === 401 || typedError?.response?.status === 403) {
                router.push("/login");
            } else if (typedError?.response?.data?.message) {
                setLoading(false);
                toast.error(typedError?.response?.data?.message);
            } else {
                setLoading(false);
                toast.error(SOMETHING_WRONG);
            }
        }
    };

    const closeModal = (): void => {
        setClickedOption(null);
        setIsOpen(!isOpen);
    };

    const handleZipDownload = async (data: InvoiceElement): Promise<void> => {
        setClickedOption(null);
        setLoading(true);
        try {
            const response = await axiosInstance.get(`/downloadZip/${data?._id}`);
            if (response.status === 200) {
                const responseData = response.data as DownloadResponse;
                const link = document.createElement("a");
                link.href = "data:application/zip;base64," + responseData?.base64Pdf;
                link.setAttribute("download", responseData?.fileName);
                link.setAttribute("target", "_blank");
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setLoading(false);
            } else {
                setLoading(false);
                toast.error(SOMETHING_WRONG);
            }
        } catch (error: unknown) {
            const typedError = error as ErrorResponse;
            if (typedError?.response?.status === 401 || typedError?.response?.status === 403) {
                router.push("/login");
            } else if (typedError?.response?.data?.message) {
                setLoading(false);
                toast.error(typedError?.response?.data?.message);
            } else {
                setLoading(false);
                toast.error(SOMETHING_WRONG);
            }
        }
    };

    const invoiceNameInputRef = useRef<HTMLInputElement>(null);
    const editButtonRef = useRef<HTMLDivElement>(null);

    const handleClickOutside = (event: Event, index?: number): void => {
        const target = event.target as Node;

        if (
            invoiceNameInputRef.current &&
            !invoiceNameInputRef.current.contains(target) &&
            editButtonRef.current &&
            !editButtonRef.current?.contains(target)
        ) {
            setInvoiceDate({ ...invoiceDate, open: true });
        }

        if (
            typeof index === 'number' &&
            zipList[index]?.nameRef?.current &&
            !zipList[index].nameRef.current!.contains(target) &&
            zipList[index]?.editRef?.current &&
            !zipList[index].editRef.current!.contains(target)
        ) {
            const updatedFields = [...zipList];
            if (updatedFields[index]) {
                updatedFields[index].open = true;
                setZipList(updatedFields);
            }
        }
    };

    useEffect(() => {
        const globalClickHandler = (event: Event): void => {
            handleClickOutside(event);
        };

        const indexSpecificHandlers = zipList.map((_, index) => (event: Event) => {
            handleClickOutside(event, index);
        });

        document.body.addEventListener("click", globalClickHandler);

        indexSpecificHandlers.forEach((handler, index) => {
            if (
                zipList[index]?.nameRef?.current &&
                zipList[index]?.editRef?.current
            ) {
                document.body.addEventListener("click", handler);
            }
        });

        return () => {
            document.body.removeEventListener("click", globalClickHandler);
            indexSpecificHandlers.forEach((handler) => {
                document.body.removeEventListener("click", handler);
            });
        };
    }, [zipList, invoiceDate]);

    return (
        <>
            <ModelDialogue
                className={"admin-model-box"}
                open={isOpen}
                setOpen={setIsOpen}
                confirmationText="Bitte bestätigen Sie diese Aktion.">
                <Grid container>
                    <Grid size={12}>
                        <Box
                            className="pedding-0"
                            sx={{
                                display: "flex",
                                flexDirection: "row",
                                gap: 2,
                            }}>
                            <Button
                                color="inherit"
                                onClick={closeModal}
                                sx={{
                                    background: "#E2F2F2",
                                    borderRadius: 28,
                                    color: "var(--color-primary)",
                                    width: 111,
                                    height: 42,
                                    "fontFamily": "Inter"
                                }}>
                                Abbrechen
                            </Button>
                            <Button
                                onClick={handleModalAgree}
                                type="button"
                                sx={{
                                    "&:hover": {
                                        background: "var(--color-primary)",
                                    },
                                    "background": "var(--color-primary)",
                                    "borderRadius": 28,
                                    "color": "#fff",
                                    "width": 111,
                                    "height": 42,
                                    "fontFamily": "Inter"
                                }}>
                                Bestätigen
                            </Button>
                        </Box>
                    </Grid>
                </Grid>

            </ModelDialogue>
            <Grid container>
                <Grid size={{ xs: 12 }}>
                    <Typography
                        sx={{
                            mt: 0,
                            fontWeight: 700,
                            fontSize: 36,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Abrechnung
                    </Typography>
                </Grid>

                <Grid size={{ xs: 12 }}>
                    <Typography
                        sx={{
                            mt: 2,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Neuer Abrechnungszyklus
                    </Typography>
                </Grid>
            </Grid>

            <div
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full text-left p-[11px] sm:p-[7px]"
                style={{
                    marginTop: 25,
                    borderRadius: 4,
                    border: "1px solid #D6D8DC",
                }}
            >
                <div className="xs:w-full sm:w-[60%] md:w-[50%] lg:w-[60%] flex-row flex items-center">
                    {invoiceDate?.open && (
                        <p
                            style={{
                                fontSize: 16,
                                fontFamily: "Inter",
                                color: "#6F7680",
                                marginLeft: 3,
                                lineBreak: "anywhere",
                            }}
                            className="xs:pb-2 sm:pb-0"
                        >
                            {invoiceDate?.name}
                        </p>
                    )}
                    {!invoiceDate?.open && (
                        <input
                            ref={invoiceNameInputRef}
                            type="text"
                            className="xs:pb-2 sm:pb-0"
                            style={{
                                width: "100%",
                                color: "#6F7680",
                                fontFamily: "Inter",
                                fontSize: 16,
                                fontWeight: 400,
                                lineHeight: "40px",
                                // background: "#E2F2F2",
                                paddingLeft: 7,
                                paddingRight: 7,
                                outline: "none",
                            }}
                            name="invoiceName"
                            value={invoiceDate?.name ? invoiceDate?.name : ""}
                            onChange={(e) =>
                                setInvoiceDate({ ...invoiceDate, name: e?.target?.value })
                            }
                            onBlur={() => setInvoiceDate({ ...invoiceDate, open: true })}
                        />
                    )}
                    <div
                        ref={editButtonRef}
                        className="grid place-items-center cursor-pointer pl-1 xs:pb-2 sm:pb-0"
                        onClick={() => setInvoiceDate({ ...invoiceDate, open: false })}
                        style={{ display: invoiceDate?.open ? "block" : "none" }}
                    >
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M5.25 11.8129H2.625C2.50897 11.8129 2.39769 11.7668 2.31564 11.6848C2.23359 11.6027 2.1875 11.4915 2.1875 11.3754V8.93164C2.1875 8.87419 2.19882 8.8173 2.2208 8.76422C2.24279 8.71114 2.27502 8.66291 2.31564 8.62228L8.87814 2.05978C8.96019 1.97773 9.07147 1.93164 9.1875 1.93164C9.30353 1.93164 9.41481 1.97773 9.49686 2.05978L11.9406 4.50356C12.0227 4.58561 12.0688 4.69689 12.0688 4.81292C12.0688 4.92895 12.0227 5.04023 11.9406 5.12228L5.25 11.8129Z"
                                stroke="#005859"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M7.4375 3.5L10.5 6.5625"
                                stroke="#005859"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M11.812 11.813H5.24951L2.21484 8.77832"
                                stroke="#005859"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>
                <div className="flex flex-col w-full gap-2 sm:flex-row sm:w-[40%] md:w-[50%] lg:w-[40%] mt-3 sm:mt-0">
                    <Button
                        color="inherit"
                        onClick={() => {
                            setClickedOption(2);
                            setIsOpen(true);
                        }}
                        sx={{
                            backgroundColor: "#E2F2F2",
                            borderRadius: "28px",
                            color: "var(--color-primary)",
                            fontFamily: "Inter",
                            textAlign: "center",
                            fontSize: "0.875rem",
                            fontWeight: 500,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            paddingY: "8px",
                            paddingX: "12px",
                            width: "100%",
                            minWidth: "0",
                            flexShrink: 1,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}>
                        Testlauf starten
                    </Button>
                    <Button
                        onClick={() => {
                            setClickedOption(1);
                            setIsOpen(true);
                        }}
                        sx={{
                            borderRadius: "28px",
                            backgroundColor: "var(--color-primary)",
                            color: "var(--color-white)",
                            fontFamily: "Inter",
                            textAlign: "center",
                            fontSize: "0.875rem",
                            fontWeight: 500,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            paddingY: "8px",
                            paddingX: "12px",
                            width: "100%",
                            minWidth: "0",
                            flexShrink: 1,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                        }}>
                        Abrechnung starten
                    </Button>
                </div>
            </div>
            {zipList?.length > 0 && (
                <Grid container>
                    <Grid size={{ xs: 12 }}>
                        <Typography
                            sx={{
                                mt: 6,
                                fontWeight: 700,
                                fontSize: 20,
                                lineHeight: 1.6,
                                color: "#363F4A",
                                fontFamily: "Metropolis",
                                fontStyle: "normal",
                            }}
                        >
                            Vergangene Abrechnungszyklen
                        </Typography>
                    </Grid>
                </Grid>
            )}

            {zipList?.map((item, i) => {
                return (
                    <div
                        key={item._id}
                        className="flex flex-col sm:flex-row justify-between items-start sm:items-center w-full text-left p-[11px] sm:p-[7px]"
                        style={{
                            marginTop: 25,
                            borderRadius: 4,
                            border: "1px solid #D6D8DC",
                        }}
                    >
                        <div className="xs:w-full sm:w-[55%] md:w-[60%] lg:w-[70%] flex-row flex items-center justify-start">
                            {item?.open && (
                                <p
                                    className="xs:pb-2 sm:pb-0"
                                    style={{
                                        fontSize: 16,
                                        fontFamily: "Inter",
                                        color: "#6F7680",
                                        marginLeft: 3,
                                        lineBreak: "anywhere",
                                    }}
                                >
                                    {item?.name}
                                </p>
                            )}
                            {!item?.open && (
                                <input
                                    ref={item?.nameRef}
                                    type="text"
                                    className="xs:pb-2 sm:pb-0"
                                    style={{
                                        width: "100%",
                                        color: "#6F7680",
                                        fontFamily: "Inter",
                                        fontSize: 16,
                                        fontWeight: 400,
                                        lineHeight: "40px",
                                        // background: "#E2F2F2",
                                        paddingLeft: 7,
                                        paddingRight: 7,
                                        outline: "none",
                                    }}
                                    name="name"
                                    value={item?.name ? item?.name : ""}
                                    onChange={(e) => {
                                        const updatedFields = [...zipList];
                                        if (updatedFields[i]) {
                                            updatedFields[i].name = e?.target?.value;
                                            setZipList(updatedFields);
                                        }
                                    }}
                                    onBlur={async () => {
                                        const updatedFields = [...zipList];
                                        if (updatedFields[i]) {
                                            updatedFields[i].open = true;
                                            setZipList(updatedFields);
                                            await axiosInstance.post(`/updateInvoiceName`, {
                                                summaryId: item?._id,
                                                name: item?.name,
                                            });
                                        }
                                    }}
                                />
                            )}

                            <div
                                ref={item?.editRef}
                                className="grid place-items-center pr-3 cursor-pointer pl-1 xs:pb-2 sm:pb-0"
                                onClick={() => {
                                    const updatedFields = [...zipList];
                                    if (updatedFields[i]) {
                                        updatedFields[i].open = false;
                                        setZipList(updatedFields);
                                    }
                                }}
                                style={{ display: item?.open ? "block" : "none" }}
                            >
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M5.25 11.8129H2.625C2.50897 11.8129 2.39769 11.7668 2.31564 11.6848C2.23359 11.6027 2.1875 11.4915 2.1875 11.3754V8.93164C2.1875 8.87419 2.19882 8.8173 2.2208 8.76422C2.24279 8.71114 2.27502 8.66291 2.31564 8.62228L8.87814 2.05978C8.96019 1.97773 9.07147 1.93164 9.1875 1.93164C9.30353 1.93164 9.41481 1.97773 9.49686 2.05978L11.9406 4.50356C12.0227 4.58561 12.0688 4.69689 12.0688 4.81292C12.0688 4.92895 12.0227 5.04023 11.9406 5.12228L5.25 11.8129Z"
                                        stroke="#005859"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M7.4375 3.5L10.5 6.5625"
                                        stroke="#005859"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                    <path
                                        d="M11.812 11.813H5.24951L2.21484 8.77832"
                                        stroke="#005859"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                        </div>
                        <div className="flex flex-col justify-start sm:justify-end w-full gap-2 sm:flex-row sm:w-[45%] md:w-[auto] lg:w-[40%] mt-3 sm:mt-0">
                            <Button
                                onClick={() => handleZipDownload(item)}
                                sx={{
                                    backgroundColor: "#E2F2F2", // custom color
                                    borderRadius: "28px",
                                    color: "var(--color-primary)",
                                    fontFamily: "Inter",
                                    textAlign: "center",
                                    fontSize: "0.875rem", // equivalent to Tailwind's text-sm
                                    fontWeight: 500,
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    paddingY: "8px", // py-2
                                    paddingX: "24px",
                                    marginBottom: { xs: "0.375rem", sm: "0rem", md: "0rem" }, // mb-1.5 (6px) xs, 0 on sm+
                                    marginTop: { xs: "0.75rem", sm: "0rem" }, // mt-3 (12px) xs, 0 on sm+
                                    width: { xs: "100%", sm: "100%", md: "auto" },
                                    minWidth: "0", // allow shrinking
                                    flexShrink: 1, // allow button to shrink
                                    whiteSpace: "nowrap", // prevent text wrapping
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                }}>
                                Zusammenfassung herunterladen
                            </Button>
                            {/* <button
                                type="button"
                                className="text-center text-teal-800 text-sm font-medium interFonts rounded-[28px] justify-center items-center md:w-[270px] h-[38px] px-4 py-2 bg-custom-E2F2F2 hover:bg-custom-E2F2F2 xs:mt-3 sm:mt-0 xs:mb-1.5 sm:mb-0 xs:float-left sm:float-right md:float-right xs:w-full"
                                onClick={() => handleZipDownload(item)}
                            >
                                Zusammenfassung herunterladen
                            </button> */}
                        </div>
                    </div>
                );
            })}
            {/* {zipList?.length === 0 && <p>No Summary Found</p>} */}

            <Grid container>
                <Grid size={{ xs: 12 }}>
                    <Button
                        color="inherit"
                        onClick={() => router.push("/landing")}
                        sx={{
                            mr: 1,
                            background: "#E2F2F2",
                            borderRadius: 28,
                            color: "var(--color-primary)",
                            width: 87,
                            height: 42,
                            marginTop: 10,
                            "fontFamily": "Inter"
                        }}>
                        Zurück
                    </Button>
                </Grid>
            </Grid>
        </>
    );
};

export default InvoicePage;
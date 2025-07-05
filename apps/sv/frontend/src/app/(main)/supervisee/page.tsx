'use client';

import { Box, Button, Grid, Typography } from "@mui/material";
import TextField from "@ui-mui/textField";
import Select from "@ui-mui/select";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import ModelDialogue from "@ui-mui/components/modelDialogue";
import { themeColors } from "@constants/colorCodes";
import { SOMETHING_WRONG } from "@constants/index";
import axiosInstance from "@utils/axiosInstance";
import { Supervisee, SuperviseeFormData, DeleteData } from "@app-types/supervisee";

const SuperviseePage = () => {
    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<SuperviseeFormData>({
        defaultValues: {
            supervisees: [
                {
                    _id: "",
                    firstName: "",
                    lastName: "",
                    streetAndHouseNumber: "",
                    postalCode: "",
                    city: "",
                    country: "",
                    email: "",
                    costBearer: "",
                },
            ],
        },
        mode: "onChange",
        reValidateMode: "onChange",
    });

    const initialObj: Supervisee = {
        _id: "",
        firstName: "",
        lastName: "",
        streetAndHouseNumber: "",
        postalCode: "",
        city: "",
        country: "",
        email: "",
        costBearer: "",
    };

    const [deletedIds, setDeletedIds] = useState<string[]>([]);
    const [superviseeData, setSuperviseeData] = useState<Supervisee[]>([initialObj]);
    const [searchData, setSearchData] = useState<Supervisee[]>([initialObj]);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const router = useRouter();
    const [open, setOpen] = useState<boolean>(false);
    const [deleteData, setDeleteData] = useState<DeleteData>({} as DeleteData);

    const onSubmit = async (): Promise<void> => {
        try {
            const finalData = { supervisees: superviseeData, deletedIds };
            const response = await axiosInstance.post(`/supervisee`, finalData);
            if (response?.status === 200) {
                router.push("/landing");
                toast.success(response?.data?.message);
            } else {
                toast.error(SOMETHING_WRONG);
            }
        } catch (error: any) {
            if (error?.response?.status === 401 || error?.response?.status === 403) {
                router.push("/login");
            } else if (error?.response?.data?.message) {
                toast.error(error?.response?.data?.message);
            } else {
                toast.error(SOMETHING_WRONG);
            }
        }
    };

    const addSupervisee = (e: React.MouseEvent<HTMLButtonElement>): void => {
        e.preventDefault();
        const updateFields = [...superviseeData];
        updateFields.push(initialObj);
        setSuperviseeData(updateFields);
        setSearchData(updateFields);
        setValue(`supervisees[${updateFields?.length - 1}].costBearer` as any, "");
    };

    const handleModelAgree = (): void => {
        if (deleteData?.id) {
            const updateDeletedIds = [...deletedIds, deleteData?.id];
            setDeletedIds(updateDeletedIds);
        }
        const updateFields = [...superviseeData];
        updateFields.splice(deleteData?.index, 1);
        setSuperviseeData(updateFields);
        setSearchData(updateFields);
        setDeleteData({} as DeleteData);
        setOpen(false);
    };

    const closeModel = (): void => {
        setOpen(false);
        setDeleteData({} as DeleteData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number, name: keyof Supervisee): void => {
        const updatedFields: any = [...superviseeData];
        const value = e.target.value;
        updatedFields[index][name] = value;

        setSuperviseeData(updatedFields);
        setSearchData(updatedFields);

        setValue(`supervisees[${index}].${name}` as any, value, {
            shouldValidate: true,
        });
    };

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await axiosInstance.get(`/supervisee`);
                const responseData: Supervisee[] = response?.data?.data;
                if (response?.status === 200) {
                    if (responseData?.length > 0) {
                        setSuperviseeData(responseData);
                        setSearchData(responseData);
                        if (responseData?.length > 0) {
                            responseData?.map((item, index) => {
                                for (const key in item) {
                                    if (Object.hasOwnProperty.call(item, key)) {
                                        const element = item[key as keyof Supervisee];
                                        setValue(`supervisees[${index}].${key}` as any, element, {
                                            shouldValidate: false,
                                        });
                                    }
                                }
                            });
                        }
                    }
                } else {
                    toast.error(SOMETHING_WRONG);
                }
            } catch (error: any) {
                if (
                    error?.response?.status === 401 ||
                    error?.response?.status === 403
                ) {
                    router.push("/login");
                } else if (error?.response?.data?.message) {
                    toast.error(error?.response?.data?.message);
                } else {
                    toast.error(SOMETHING_WRONG);
                }
            }
        }
        const checkIsAdmin = localStorage.getItem("sv-is-admin");
        if (checkIsAdmin === "1") {
            router.push("/landing");
        } else {
            fetchData();
        }
    }, [router, setValue]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>): void => {
        const searchTerm = e?.target?.value;
        setSearchTerm(searchTerm);
        const lowerCaseSearchTerm = searchTerm.toLowerCase().trim();
        const filteredResults = superviseeData.filter((item) => {
            return (
                item?.email?.toLowerCase()?.trim().includes(lowerCaseSearchTerm) ||
                item?.firstName?.toLowerCase()?.trim().includes(lowerCaseSearchTerm) ||
                item?.lastName?.toLowerCase()?.trim().includes(lowerCaseSearchTerm)
            );
        });
        setSearchData(filteredResults);
    };

    useEffect(() => {
        if (searchData.length === 0) {
            const searchInput = document.getElementById("search") as HTMLInputElement;
            if (searchInput) {
                searchInput.focus();
            }
        }
    }, [searchTerm]);

    return (
        <div className="main-content">
            <ModelDialogue
                open={open}
                setOpen={setOpen}
                confirmationText="Bitte bestätigen Sie diese Aktion. Löschen Sie nur Supervisand:innen,
          falls diese nicht mehr Teil der aktuellen Abrechnung sind.">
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
                                onClick={closeModel}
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
                                onClick={handleModelAgree}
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
            <div className="user-main-content py-14 px-44">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="w-full flex flex-col items-center"
                >
                    <div className="form-middle">
                        <Grid container className="justify-between items-center">
                            <Grid size={{ xs: 12, sm: 6, md: 6, xl: 6 }}>
                                <Typography
                                    sx={{
                                        mt: 0,
                                        pl: 1,
                                        fontWeight: 700,
                                        fontSize: 36,
                                        lineHeight: 1.6,
                                        color: "#363F4A",
                                        fontFamily: "Metropolis",
                                        fontStyle: "normal",
                                    }}
                                >
                                    Supervisand:innen
                                </Typography>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 3, md: 3, xl: 3 }}>
                                <TextField
                                    sx={{ mt: 3, mr: 1, pl: 1 }}
                                    name="search"
                                    type="text"
                                    focusColor={themeColors.PrimaryColor}
                                    id="search"
                                    label="Suche"
                                    variant="outlined"
                                    slotProps={{
                                        input: { className: "interFonts" },
                                    }}
                                    className="xs:w-full sm:w-[50%] xs:float-left sm:float-right"
                                    onChange={handleSearch}
                                    value={searchTerm}
                                />
                            </Grid>
                        </Grid>

                        {searchData?.length > 0 &&
                            searchData.map((supervisee, index) => (
                                <div key={index} className="w-full">
                                    <Grid container>
                                        <input
                                            type="hidden"
                                            name="_id"
                                            value={`supervisees[${index}]._id`}
                                        />
                                        <Grid size={{ xs: 6.5, sm: 6, md: 6, xl: 6 }}>
                                            <Typography
                                                sx={{
                                                    mt: 3,
                                                    pl: 1,
                                                    fontWeight: 700,
                                                    fontSize: 20,
                                                    lineHeight: 1.6,
                                                    color: "#363F4A",
                                                    fontFamily: "Metropolis",
                                                    fontStyle: "normal",
                                                }}
                                            >
                                                Supervisand:in {index + 1}
                                            </Typography>
                                        </Grid>
                                    </Grid>
                                    <Grid container>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <TextField
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                id={`supervisees[${index}].firstName`}
                                                fullWidth
                                                label="Vorname*"
                                                variant="outlined"
                                                {...register(`supervisees[${index}].firstName` as any, {
                                                    required: "Dieses Feld ist ein Pflichtfeld",
                                                })}
                                                errorObject={errors?.supervisees?.[index]?.firstName}
                                                slotProps={{
                                                    input: { className: "interFonts" },
                                                    inputLabel: { shrink: true }
                                                }}
                                                value={supervisee?.firstName || ""}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e, index, "firstName")}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <TextField
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                id={`supervisees[${index}].lastName`}
                                                fullWidth
                                                label="Nachname*"
                                                variant="outlined"
                                                {...register(`supervisees[${index}].lastName` as any, {
                                                    required: "Dieses Feld ist ein Pflichtfeld",
                                                })}
                                                errorObject={errors?.supervisees?.[index]?.lastName}
                                                slotProps={{
                                                    input: { className: "interFonts" },
                                                    inputLabel: { shrink: true }
                                                }}
                                                value={supervisee?.lastName || ""}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e, index, "lastName")}
                                            />
                                        </Grid>
                                    </Grid>

                                    <Grid container>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <TextField
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                id={`supervisees[${index}].streetAndHouseNumber`}
                                                fullWidth
                                                label="Strasse und Hausnummer*"
                                                variant="outlined"
                                                {...register(
                                                    `supervisees[${index}].streetAndHouseNumber` as any,
                                                    {
                                                        required: "Dieses Feld ist ein Pflichtfeld",
                                                    }
                                                )}
                                                errorObject={
                                                    errors?.supervisees?.[index]?.streetAndHouseNumber
                                                }
                                                slotProps={{
                                                    input: { className: "interFonts" },
                                                    inputLabel: { shrink: true }
                                                }}
                                                value={supervisee?.streetAndHouseNumber || ""}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                                    handleChange(e, index, "streetAndHouseNumber")
                                                }
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <TextField
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                type="number"
                                                focusColor={themeColors.PrimaryColor}
                                                id={`supervisees[${index}].postalCode`}
                                                fullWidth
                                                label="PLZ*"
                                                variant="outlined"
                                                {...register(`supervisees[${index}].postalCode` as any, {
                                                    required: "Dieses Feld ist ein Pflichtfeld",
                                                    pattern: {
                                                        value: /^(0|[1-9]\d*)(\.\d+)?$/,
                                                        message: "Bitte nur Zahlen eingeben",
                                                    },
                                                    maxLength: {
                                                        value: 5,
                                                        message: "Bitte maximal fünf Zeichen eingeben",
                                                    },
                                                })}
                                                errorObject={errors?.supervisees?.[index]?.postalCode}
                                                slotProps={{
                                                    input: { className: "interFonts" },
                                                    inputLabel: { shrink: true }
                                                }}
                                                value={supervisee?.postalCode || ""}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                    if (e.target.value.length <= 5) {
                                                        handleChange(e, index, "postalCode");
                                                    }
                                                }}
                                            />
                                        </Grid>
                                    </Grid>

                                    <Grid container>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <TextField
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                id={`supervisees[${index}].city`}
                                                fullWidth
                                                label="Ort*"
                                                variant="outlined"
                                                {...register(`supervisees[${index}].city` as any, {
                                                    required: "Dieses Feld ist ein Pflichtfeld",
                                                })}
                                                errorObject={errors?.supervisees?.[index]?.city}
                                                slotProps={{
                                                    input: { className: "interFonts" },
                                                    inputLabel: { shrink: true }
                                                }}
                                                value={supervisee?.city || ""}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e, index, "city")}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <TextField
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                id={`supervisees[${index}].country`}
                                                fullWidth
                                                label="Land*"
                                                variant="outlined"
                                                {...register(`supervisees[${index}].country` as any, {
                                                    required: "Dieses Feld ist ein Pflichtfeld",
                                                })}
                                                errorObject={errors?.supervisees?.[index]?.country}
                                                slotProps={{
                                                    input: { className: "interFonts" },
                                                    inputLabel: { shrink: true }
                                                }}
                                                value={supervisee?.country || ""}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e, index, "country")}
                                            />
                                        </Grid>
                                    </Grid>

                                    <Grid container>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <TextField
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                type="text"
                                                focusColor={themeColors.PrimaryColor}
                                                id={`supervisees[${index}].email`}
                                                fullWidth
                                                label="Email"
                                                variant="outlined"
                                                {...register(`supervisees[${index}].email` as any, {
                                                    required: false,
                                                    pattern: {
                                                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                                                        message: "Die E-Mail-Adresse sollte korrekt sein.",
                                                    },
                                                })}
                                                errorObject={errors?.supervisees?.[index]?.email}
                                                slotProps={{
                                                    input: { className: "interFonts" },
                                                    inputLabel: { shrink: true }
                                                }}
                                                value={supervisee?.email || ""}
                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(e, index, "email")}
                                            />
                                        </Grid>
                                        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}>
                                            <Select
                                                label="Kostenträger*"
                                                options={[
                                                    { value: "Institut", label: "Institut" },
                                                    { value: "Privat", label: "Privat" }
                                                ]}
                                                value={supervisee?.costBearer || ""}
                                                {...register(`supervisees[${index}].costBearer` as any, {
                                                    required: "Dieses Feld ist ein Pflichtfeld"
                                                })}
                                                errorObject={errors?.supervisees?.[index]?.costBearer}
                                                onChange={(value) => {
                                                    const updatedFields: any = [...superviseeData];
                                                    updatedFields[index].costBearer = value;
                                                    setSuperviseeData(updatedFields);
                                                    setSearchData(updatedFields);
                                                    setValue(`supervisees[${index}].costBearer` as any, value, {
                                                        shouldValidate: true,
                                                    });
                                                }}
                                                sx={{ pl: 1, pr: 1, mt: 4 }}
                                                focusColor={themeColors.PrimaryColor}
                                            />
                                        </Grid>
                                    </Grid>

                                    <Grid container sx={{ pl: 1, pr: 1, mt: 4 }}>
                                        <Grid
                                            size={{ xs: 6, sm: 6, md: 6, xl: 6 }}
                                            style={{ textAlign: "left" }}
                                        >
                                            <Button
                                                className="customRedBtn"
                                                color="inherit"
                                                onClick={() => {
                                                    setOpen(true);
                                                    setDeleteData({
                                                        index: index,
                                                        id: supervisee?._id,
                                                    });
                                                }}
                                                sx={{
                                                    mr: 1,
                                                    background: "#E2F2F2",
                                                    borderRadius: 28,
                                                    width: 111,
                                                    height: 42,
                                                    "fontFamily": "Inter"
                                                }}>
                                                Löschen
                                            </Button>
                                        </Grid>
                                    </Grid>
                                </div>
                            ))}

                        <Grid container>
                            <Grid size={{ xs: 6.5, sm: 6, md: 6, xl: 6 }}>
                                <Typography
                                    sx={{
                                        mt: 3,
                                        pl: 1,
                                        fontWeight: 700,
                                        fontSize: 20,
                                        lineHeight: 1.6,
                                        color: "#363F4A",
                                        fontFamily: "Metropolis",
                                        fontStyle: "normal",
                                    }}
                                >
                                    Supervisand:in {superviseeData?.length + 1}
                                </Typography>
                            </Grid>
                        </Grid>

                        <div className="flex-col justify-start items-center inline-flex gap-5 btnwhitebg pt-4 w-full addMore">
                            <button
                                type="button"
                                className="border font-normal border-dashed border-gray-300 rounded-lg bg-white py-2 interFonts w-full text-gray-500 h-14"
                                style={{
                                    color: "#6F7680",
                                    width: "100%",
                                    height: 56,
                                    lineHeight: "20px",
                                }}
                                onClick={addSupervisee}
                            >
                                Bitte klicken, um eine neue Supervisand:in hinzuzufügen
                            </button>
                        </div>

                        <Grid container>
                            <Grid size={12}>
                                <Box
                                    className="pedding-0"
                                    sx={{
                                        display: "flex",
                                        flexDirection: "row",
                                        pt: 4,
                                        pl: 1,
                                        pr: 1,
                                    }}>
                                    <Button
                                        color="inherit"
                                        onClick={() => router.push("/landing")}
                                        sx={{
                                            mr: 1,
                                            background: "#E2F2F2",
                                            borderRadius: 28,
                                            color: "var(--color-primary)",
                                            width: 111,
                                            height: 42,
                                            "fontFamily": "Inter"
                                        }}>
                                        Zurück
                                    </Button>
                                    <Box sx={{ flex: "1 1 auto" }} />
                                    <Button
                                        type="submit"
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
                                        Speichern
                                    </Button>
                                </Box>
                            </Grid>
                        </Grid>
                    </div>
                </form>
            </div>
        </div>
    );
};
export default SuperviseePage;
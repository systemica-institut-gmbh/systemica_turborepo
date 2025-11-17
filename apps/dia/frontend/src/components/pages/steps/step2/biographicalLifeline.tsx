import { FormControl, Grid, IconButton, MenuItem, Select, Typography, SelectChangeEvent } from "@mui/material";
import { useContext, useEffect, useState, useMemo } from "react";
import { StepsContext } from "@context/steps.context";
import { Delete } from "@mui/icons-material";
import CssTextField from "@components/common/cssTextField";
import { BiographicalTimelineItem } from "@app-types/biographical-timeline";

const BiographicalLifelineStep2 = ({
    nextClicked,
    setNextClicked,
}: {
    nextClicked: boolean;
    setNextClicked: (nextClicked: boolean) => void;
}) => {
    const { state, dispatch } = useContext(StepsContext);
    const stepName = useMemo(() => state?.step3?.stepName || "Biographische Lebenslinie", [state?.step3?.stepName]);

    const initialObj: BiographicalTimelineItem = {
        keyword: "",
        yearOfLife: "",
        valence: "",
        intensity: "",
        description: "",
    };

    const [biographische, setBiographische] = useState<BiographicalTimelineItem[]>(
        state?.step3?.data?.length && state?.step3?.data?.length > 0 ? state?.step3?.data : [{ ...initialObj }]
    );

    const handleAddMore = (event: React.MouseEvent<HTMLButtonElement>) => {
        event.preventDefault();
        const updatedBiographische = [...biographische, { ...initialObj }];
        setBiographische(updatedBiographische);
        resetIndex(updatedBiographische);
    };

    const handleRemove = (event: React.MouseEvent<HTMLButtonElement>, index: number) => {
        event.preventDefault();
        const updatedBiographische = biographische.filter((_, i) => i !== index);
        setBiographische(updatedBiographische);
        resetIndex(updatedBiographische);
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent,
        index: number
    ) => {
        const inputName = e?.target?.name as keyof BiographicalTimelineItem;
        const value = e?.target?.value;
        if (value) {
            setNextClicked(false);
        }

        const updatedArray = [...biographische];
        if (updatedArray[index]) {
            updatedArray[index] = {
                ...updatedArray[index],
                [inputName]: value,
            };
            setBiographische(updatedArray);
        }
    };

    const resetIndex = (ressource: BiographicalTimelineItem[]) => {
        setBiographische(ressource);
    };

    useEffect(() => {
        dispatch({
            type: "STEP3",
            payload: {
                ...state?.step3,
                data: biographische,
                stepName,
            },
        });
    }, [biographische]);

    return (
        <>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} className="pedding-0" sx={{ pl: 1, pr: 1 }}>
                    <Typography
                        sx={{
                            ml: 0,
                            mt: 3,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Instruktion
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 2,
                            fontWeight: 400,
                            fontSize: 18,
                            color: "#6F7680",
                            fontFamily: "Inter",
                            fontStyle: "normal",
                            lineHeight: 1.6,
                        }}
                    >
                        Im Folgenden finden Sie einige Felder um Ihrer Behandler:in einen Überblick über Ihre
                        lebensgeschichtliche Entwicklung (Geburt bis zum heutigen Tag) zu geben. Bitte füllen Sie für 6
                        bis 12 für Sie zentrale Lebensereignisse die folgenden Angaben aus und lassen Sie sich dabei
                        ausreichend Zeit. Renamed to Bitte füllen Sie mindestens für 10 bis 15 für Sie zentrale
                        Lebensereignisse die folgenden Angaben aus und lassen Sie sich dabei ausreichend Zeit.
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                    <Typography
                        className="pedding-0"
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 2,
                            fontWeight: 400,
                            fontSize: 18,
                            color: "#6F7680",
                            fontFamily: "Inter",
                            fontStyle: "normal",
                            lineHeight: 1.6,
                        }}
                    >
                        Für uns von Interesse sind besonders einschneidende oder auch prägende Lebensereignisse mit
                        nachhaltigen Auswirkungen, die Ihnen bis heute gut in Erinnerung geblieben sind. Zusätzlich
                        sollen Sie angeben, ob Sie das jeweilige Lebensereignis als positiv oder negativ bewerten.
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} className="pedding-0" sx={{ pl: 1, pr: 1 }}>
                    <Typography
                        sx={{
                            ml: 0,
                            mt: 3,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Biographische Lebenslinie
                    </Typography>
                </Grid>
            </Grid>
            <div className="scrollable-box-container !pt-5">
                <div
                    className={`input-group flex items-center gap-2 pt-3`}
                    key={`biographical-lifeline-${state?.step3?.data?.length}`} // Add key to prevent React warnings
                >
                    <div className="inline-flex flex-col items-center justify-start gap-3">
                        <div className="text-md metropolisFonts pb-3 font-semibold text-gray-700">Index</div>
                        {state?.step3?.data &&
                            state?.step3?.data?.length > 0 &&
                            state?.step3?.data?.map((item, i) => {
                                return (
                                    <input
                                        key={`index-${i}`}
                                        disabled
                                        name="Index"
                                        type="text"
                                        className="rounded-lg bg-white px-3 py-4 text-gray-500 shadow"
                                        style={{
                                            width: 59,
                                            height: 56,
                                            boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                                            textAlign: "center",
                                        }}
                                        value={i + 1}
                                        onChange={(event) => handleChange(event, i)}
                                    />
                                );
                            })}
                    </div>
                    <div className="inline-flex flex-col items-center justify-start gap-3">
                        <div className="text-md metropolisFonts pb-3 font-semibold text-gray-700">Stichwort</div>
                        {state?.step3?.data &&
                            state?.step3?.data?.length > 0 &&
                            state?.step3?.data?.map((item, i) => {
                                const checkError =
                                    (item?.keyword === "" &&
                                        (item?.yearOfLife !== "" ||
                                            item?.valence !== "" ||
                                            item?.intensity !== "" ||
                                            item?.description !== "")) ||
                                    (nextClicked && item?.keyword === "" && i === 0);
                                return (
                                    <CssTextField
                                        key={`stichwort-${i}`}
                                        sx={{
                                            "& legend": { display: "none" },
                                            "& fieldset": {
                                                top: 0,
                                                borderWidth: "2px",
                                                borderColor: checkError ? "#d32f2f" : "transparent",
                                            },
                                            "& .MuiOutlinedInput-root:hover fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& input": {
                                                textAlign: "center",
                                            },
                                        }}
                                        name="keyword"
                                        type="text"
                                        className="box-wdth-hgt rounded-lg bg-white px-3 py-4 text-gray-500"
                                        style={{
                                            width: 250,
                                            height: 56,
                                            boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                                        }}
                                        onChange={(event) => handleChange(event, i)}
                                        value={item?.keyword}
                                    />
                                );
                            })}
                    </div>
                    <div className="inline-flex flex-col items-center justify-start gap-3">
                        <div className="text-md metropolisFonts pb-3 font-semibold text-gray-700">Lebensjahr</div>{" "}
                        {state?.step3?.data &&
                            state?.step3?.data?.length > 0 &&
                            state?.step3?.data?.map((item, i) => {
                                const yearOfLife = item?.yearOfLife ? parseInt(item.yearOfLife) : NaN;
                                const checkError =
                                    ((item?.yearOfLife === "" || isNaN(yearOfLife) || yearOfLife < 0) &&
                                        (item?.keyword !== "" ||
                                            item?.intensity !== "" ||
                                            item?.valence !== "" ||
                                            item?.description !== "")) ||
                                    (nextClicked && item?.yearOfLife === "" && i === 0);
                                return (
                                    <CssTextField
                                        key={`lebensjahr-${i}`}
                                        sx={{
                                            "& legend": { display: "none" },
                                            "& fieldset": {
                                                top: 0,
                                                borderWidth: "2px",
                                                borderColor: checkError ? "#d32f2f" : "transparent",
                                            },
                                            "& .MuiOutlinedInput-root:hover fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& input": {
                                                textAlign: "center",
                                            },
                                        }}
                                        name="yearOfLife"
                                        type="text"
                                        className="box-wdth-hgt rounded-lg bg-white px-3 py-4 text-gray-500"
                                        style={{
                                            width: 90,
                                            height: 56,
                                            boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                                        }}
                                        onChange={(event) => handleChange(event, i)}
                                        value={item?.yearOfLife}
                                    />
                                );
                            })}
                    </div>
                    <div className="inline-flex flex-col items-center justify-start gap-3">
                        <div className="text-md metropolisFonts font-semibold text-gray-700">
                            <p className="text-center">Valenz</p>
                            <p className="pinnerText" style={{ marginTop: -3 }}>
                                (positiv, negativ)
                            </p>
                        </div>
                        {state?.step3?.data &&
                            state?.step3?.data?.length > 0 &&
                            state?.step3?.data?.map((item, i) => {
                                const checkError =
                                    (item?.valence === "" &&
                                        (item?.keyword !== "" ||
                                            item?.yearOfLife !== "" ||
                                            item?.intensity !== "" ||
                                            item?.description !== "")) ||
                                    (nextClicked && item?.valence === "" && i === 0);
                                return (
                                    <FormControl key={`valenz-${i}`}>
                                        <Select
                                            key={`valenz-${i}`}
                                            name="valence"
                                            labelId="demo-simple-select-label"
                                            id="demo-simple-select"
                                            label="Valenz"
                                            className="custom-select rounded-lg bg-white text-gray-500 shadow"
                                            style={{
                                                width: 80,
                                                height: 56,
                                                boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                                                borderRadius: checkError ? "4px" : "0.5rem",
                                                borderWidth: "2px",
                                                borderColor: checkError ? "#d32f2f" : "transparent",
                                            }}
                                            value={item?.valence}
                                            onChange={(event) => handleChange(event, i)}
                                        >
                                            <MenuItem value={"positiv"}>positiv</MenuItem>
                                            <MenuItem value={"negativ"}>negativ</MenuItem>
                                        </Select>
                                    </FormControl>
                                );
                            })}
                    </div>
                    <div className="inline-flex flex-col items-center justify-start gap-3">
                        <div className="text-md metropolisFonts font-semibold text-gray-700">
                            <p className="text-center">Intensität</p>
                            <p className="pinnerText" style={{ marginTop: -3 }}>
                                (0 bis 10)
                            </p>
                        </div>
                        {state?.step3?.data &&
                            state?.step3?.data?.length > 0 &&
                            state?.step3?.data?.map((item, i) => {
                                const intensity = item?.intensity ? parseInt(item.intensity) : NaN;
                                const checkError =
                                    (item?.intensity === "" &&
                                        (item?.keyword !== "" ||
                                            item?.yearOfLife !== "" ||
                                            item?.valence !== "" ||
                                            item?.description !== "")) ||
                                    (!isNaN(intensity) && (intensity < 0 || intensity > 10)) ||
                                    (nextClicked && item?.intensity === "" && i === 0);
                                return (
                                    <CssTextField
                                        key={`intensity-${i}`}
                                        sx={{
                                            "& legend": { display: "none" },
                                            "& fieldset": {
                                                top: 0,
                                                borderWidth: "2px",
                                                borderColor: checkError ? "#d32f2f" : "transparent",
                                            },
                                            "& .MuiOutlinedInput-root:hover fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& input": {
                                                textAlign: "center",
                                            },
                                        }}
                                        name="intensity"
                                        type="text"
                                        className="box-wdth-hgt rounded-lg bg-white px-3 py-4 text-gray-500"
                                        style={{
                                            width: 75,
                                            height: 56,
                                            boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                                        }}
                                        onChange={(event) => handleChange(event, i)}
                                        value={item?.intensity}
                                    />
                                );
                            })}
                    </div>
                    <div className="inline-flex flex-col items-center justify-start gap-3">
                        <div className="text-md metropolisFonts pb-3 font-semibold text-gray-700">
                            <p className="text-center">Beschreibung</p>
                        </div>
                        {state?.step3?.data &&
                            state?.step3?.data?.length > 0 &&
                            state?.step3?.data?.map((item, i) => {
                                const checkError =
                                    (item?.description === "" &&
                                        (item?.keyword !== "" ||
                                            item?.yearOfLife !== "" ||
                                            item?.intensity !== "" ||
                                            item?.valence !== "")) ||
                                    (nextClicked && item?.description === "" && i === 0);
                                return (
                                    <CssTextField
                                        key={`description-${i}`}
                                        sx={{
                                            "& legend": { display: "none" },
                                            "& fieldset": {
                                                top: 0,
                                                borderWidth: "2px",
                                                borderColor: checkError ? "#d32f2f" : "transparent",
                                            },
                                            "& .MuiOutlinedInput-root:hover fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                                                borderColor: checkError ? "#d32f2f" : "#44A6A7",
                                            },
                                            "& input": {
                                                textAlign: "center",
                                            },
                                            // "& textarea": {
                                            //   resize: "vertical", // Allow vertical resizing
                                            // },
                                        }}
                                        name="description"
                                        type="text"
                                        className="box-wdth-hgt rounded-lg bg-white text-gray-500"
                                        style={{
                                            width: 400,
                                            minHeight: 56,
                                            height: "auto",
                                            boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                                        }}
                                        onChange={(event) => handleChange(event, i)}
                                        value={item?.description}
                                        multiline
                                        rows={1}
                                    />
                                );
                            })}
                    </div>
                    <div className="inline-flex flex-col items-center justify-start gap-3">
                        {state?.step3?.data &&
                            state?.step3?.data?.length > 0 &&
                            state?.step3?.data?.map((_, i) => {
                                return (
                                    <div
                                        key={`remove-${i}`}
                                        className={`text-center ${
                                            i === 0 ? "mb-[-50px] ml-[-40px] mt-0" : "mrtmtb ml-[-8px]"
                                        }`}
                                    >
                                        <IconButton
                                            sx={{ backgroundColor: "transparent !important" }}
                                            color="error"
                                            aria-label="Remove"
                                            onClick={(event) => i > 0 && handleRemove(event, i)}
                                        >
                                            {i > 0 && <Delete />}
                                        </IconButton>
                                    </div>
                                );
                            })}
                    </div>
                </div>
            </div>

            <div className="btnwhitebg addMore inline-flex w-full flex-col items-center justify-start gap-5 pt-4">
                <button
                    className="interFonts h-14 w-full rounded-lg border border-dashed border-gray-300 bg-white py-2 font-normal text-gray-500"
                    style={{
                        color: "#6F7680",
                        width: "100%",
                        height: 56,
                        lineHeight: "20px",
                    }}
                    onClick={(event) => handleAddMore(event)}
                >
                    Bitte klicken, um ein Lebensereignis hinzuzufügen
                </button>
            </div>
        </>
    );
};
export default BiographicalLifelineStep2;

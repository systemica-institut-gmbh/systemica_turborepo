import { Grid, IconButton, Typography, Tooltip, TextField } from "@mui/material";

const ResourceDiagnosticsStep1 = () => {
    const sampleData = [
        {
            resource: "Beziehung zu meinen Eltern",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "A",
            6: "",
            7: "P",
            8: "",
            9: "Z",
            10: "",
            r: "6",
        },
        {
            resource: "Beziehung zu meinem Ehepartner/meiner Ehepartnerin",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "A",
            8: "",
            9: "PZ",
            10: "",
            r: "8",
        },
        {
            resource: "Partnerschaft",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "A",
            8: "",
            9: "PZ",
            10: "",
            r: "8",
        },
        {
            resource: "Freunde, Freundinnen",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "A",
            5: "",
            6: "",
            7: "Z",
            8: "P",
            9: "",
            10: "",
            r: "5",
        },
        {
            resource: "Bildung",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "AZ",
            8: "P",
            9: "",
            10: "",
            r: "6",
        },
        {
            resource: "Humor",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "",
            8: "APZ",
            9: "",
            10: "",
            r: "5",
        },
        {
            resource: "Haustiere",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "",
            8: "",
            9: "",
            10: "APZ",
            r: "9",
        },
        {
            resource: "Wohnung, Haus",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "A",
            5: "",
            6: "",
            7: "Z",
            8: "",
            9: "",
            10: "P",
            r: "6",
        },
        {
            resource: "Arbeit, Ausbildung, Studium",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "AP",
            6: "",
            7: "Z",
            8: "",
            9: "",
            10: "",
            r: "7",
        },
        {
            resource: "Optimismus",
            0: "",
            1: "",
            2: "",
            3: "A",
            4: "",
            5: "P",
            6: "",
            7: "",
            8: "Z",
            9: "",
            10: "",
            r: "8",
        },
        {
            resource: "Hobby",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "A",
            8: "PZ",
            9: "",
            10: "",
            r: "5",
        },
        {
            resource: "Sport",
            0: "",
            1: "",
            2: "",
            3: "A",
            4: "",
            5: "P",
            6: "",
            7: "Z",
            8: "",
            9: "",
            10: "",
            r: "5",
        },
        {
            resource: "Musik",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "AP",
            8: "Z",
            9: "",
            10: "",
            r: "7",
        },
        {
            resource: "Überwundene Krankheit",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "",
            8: "",
            9: "",
            10: "APZ",
            r: "8",
        },
        {
            resource: "Bewältigte frühere Herausforderungen",
            0: "",
            1: "",
            2: "",
            3: "",
            4: "",
            5: "",
            6: "",
            7: "APZ",
            8: "",
            9: "",
            10: "",
            r: "6",
        },
    ];

    return (
        <>
            <Grid container>
                <Grid
                    size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    className='pedding-0'
                    sx={{ pl: 1, pr: 1 }}
                >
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
                        className='pedding-0'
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
                        Im Folgenden finden Sie eine Tabelle, in der Sie Ihre gegenwärtige
                        Fähigkeiten, Hobbies, Potenziale, Energiequellen und Kompetenzen,
                        sogenannte „Ressourcen“ eintragen sollen. Als Ressourcen bezeichnen
                        wir in der Behandlung alles was Ihnen hilft Krisen, Probleme,
                        Schwieriges und Herausforderndes in der Lebensgestaltung zu
                        bewältigen. Dazu gehören beispielsweise ihre Kompetenzen, wichtige
                        Bezugspersonen in Ihrem Umfeld, individuelle Stärken, ihre
                        kulturelle Identität, Ideen, Ideale, Erinnerungen, Spiritualität und
                        Religion.
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
                    <Typography
                        className='pedding-0'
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
                        Bitte lassen Sie sich ausreichend Zeit und tragen Sie in die
                        folgende Tabelle{" "}
                        <span className='font-medium' style={{ color: "#1E9091" }}>
                            12-20 Ihrer individuellen Ressourcen
                        </span>{" "}
                        in der ersten Spalte ein. Kennzeichen Sie in den weiteren Spalten
                        bitte die Stärke und Ausprägung der jeweiligen Ressource [0 –
                        schwach ausgeprägt, 10 stark ausgeprägt], wie folgt:
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
                    <div className='flex justify-start items-center pl-2 mt-6 text-gray-500 pedding-0'>
                        <div
                            className='bg-white shadow-lg p-1 rounded-lg flex items-center justify-center'
                            style={{ boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)" }}
                        >
                            <p
                                className='text-center w-9 h-9 flex items-center font-medium justify-center'
                                style={{ fontSize: 18 }}
                            >
                                A
                            </p>
                        </div>
                        <div
                            className='ml-3 font-normal text-gray-500 leading-6 interFonts'
                            style={{ fontSize: 18 }}
                        >
                            für{" "}
                            <span className='font-medium' style={{ color: "#1E9091" }}>
                                Ausgangszustand
                            </span>
                            , also den Durchschnitt über die letzten 3 Monate
                        </div>
                    </div>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
                    <div className='flex justify-start items-center pl-2 mt-3 text-gray-500 pedding-0'>
                        <div
                            className='bg-white shadow-lg p-1 rounded-lg flex items-center justify-center'
                            style={{ boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)" }}
                        >
                            <p
                                className='text-center w-9 h-9 flex items-center font-medium justify-center'
                                style={{ fontSize: 18 }}
                            >
                                P
                            </p>
                        </div>
                        <div
                            className='ml-3 font-normal text-gray-500 leading-6 interFonts'
                            style={{ fontSize: 18 }}
                        >
                            für{" "}
                            <span className='font-medium' style={{ color: "#1E9091" }}>
                                Potential
                            </span>
                            , also der von Ihnen eingeschätzte maximal mögliche
                            Erreichungsgrad, in anderen Worten, das was Sie sich maximal
                            zutrauen zu erreichen
                        </div>
                    </div>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
                    <div className='flex justify-start items-center pl-2 mt-3 text-gray-500 pedding-0'>
                        <div
                            className='bg-white shadow-lg p-1 rounded-lg flex items-center justify-center'
                            style={{ boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)" }}
                        >
                            <p
                                className='text-center w-9 h-9 flex font-medium items-center justify-center'
                                style={{ fontSize: 18 }}
                            >
                                Z
                            </p>
                        </div>
                        <div
                            className='ml-3 font-normal text-gray-500 leading-6 interFonts'
                            style={{ fontSize: 18 }}
                        >
                            für{" "}
                            <span className='font-medium' style={{ color: "#1E9091" }}>
                                Zielzustand
                            </span>
                            , also der von Ihnen gewünschte Zielzustand nach der Behandlung
                        </div>
                    </div>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 11, xl: 8 }}>
                    <Typography
                        className='pedding-0'
                        sx={{
                            pl: 1,
                            pr: 1,
                            mt: 4,
                            fontWeight: 400,
                            fontSize: 18,
                            color: "#6F7680",
                            fontFamily: "Inter",
                            fontStyle: "normal",
                            lineHeight: 1.6,
                        }}
                    >
                        In der Spalte{" "}
                        <span className='font-medium' style={{ color: "#1E9091" }}>
                            Relevanz
                        </span>
                        , sollen Sie von 0-10 einschätzen, inwieweit die Ressource und deren
                        gewünschter Zielzustand eine Bedeutung für Sie hat [0 – wenig
                        bedeutsam, 10 – sehr bedeutsam].
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid
                    size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
                    className='pedding-0'
                    sx={{ pl: 1, pr: 1 }}
                >
                    <Typography
                        sx={{
                            ml: 0,
                            mt: 5,
                            fontWeight: 700,
                            fontSize: 20,
                            lineHeight: 1.6,
                            color: "#363F4A",
                            fontFamily: "Metropolis",
                            fontStyle: "normal",
                        }}
                    >
                        Beispiel
                    </Typography>
                </Grid>
            </Grid>
            <Grid container>
                <Grid size={{ xs: 12, sm: 12, md: 10, xl: 8 }}>
                    <Typography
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
                        className='pedding-0'
                    >
                        Falls Sie Ihre{" "}
                        <span className='font-medium' style={{ color: "#1E9091" }}>
                            Familie
                        </span>{" "}
                        als erste Ressource benennen möchten und den{" "}
                        <span className='font-medium' style={{ color: "#1E9091" }}>
                            Ausgangszustand
                        </span>{" "}
                        auf einer 6 beurteilen, das{" "}
                        <span className='font-medium' style={{ color: "#1E9091" }}>
                            Potential
                        </span>{" "}
                        und den gewünschten{" "}
                        <span className='font-medium' style={{ color: "#1E9091" }}>
                            Zielzustand
                        </span>{" "}
                        auf einer 8 sehen, sowie die{" "}
                        <span className='font-medium' style={{ color: "#1E9091" }}>
                            Relevanz
                        </span>{" "}
                        für Sie als 5 einschätzen, würde Ihr erster Eintrag, wie folgt,
                        aussehen:
                    </Typography>
                </Grid>
            </Grid>
            <div className='scrollable-box-container'>
                <div className='input-group flex gap15'>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            Ressource
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <Tooltip key={sData.resource} title={sData.resource} placement='right' enterTouchDelay={0}>
                                    <TextField
                                        disabled
                                        sx={{
                                            "& legend": { display: "none" },
                                            "& .MuiOutlinedInput-root.Mui-disabled fieldset": {
                                                borderColor: "transparent",
                                            },
                                            "& .MuiOutlinedInput-input.Mui-disabled": {
                                                color: "#6F7680",
                                                fontFamily: "Inter",
                                                WebkitTextFillColor: "unset",
                                                textOverflow: "ellipsis",
                                            },
                                        }}
                                        name='resource'
                                        type='text'
                                        className='px-2 py-4 bg-white rounded-lg shadow gap-2.5 text-gray-500'
                                        style={{
                                            width: 142,
                                            minHeight: 56,
                                            height: "auto",
                                            boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                                        }}
                                        value={sData?.resource}
                                    />
                                </Tooltip>
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            0
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[0]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            1
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[1]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            2
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[2]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            3
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[3]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            4
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[4]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            5
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[5]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            6
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[6]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            7
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[7]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            8
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[8]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            9
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[9]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            10
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData[10]}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div className='flex-col justify-start items-center inline-flex gap-5'>
                        <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
                            R
                        </div>
                        {sampleData?.map((sData) => {
                            return (
                                <input
                                    key={sData.resource}
                                    value={sData.r}
                                    type='text'
                                    disabled
                                    className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500 text-center'
                                />
                            );
                        })}
                    </div>
                    <div
                        className={`flex-col justify-center items-center inline-flex h-full mt-0 ml-[-17px]`}
                        key={`remove1`}
                    >
                        <IconButton
                            sx={{ backgroundColor: "transparent !important" }}
                            color='error'
                            aria-label='Remove'
                        ></IconButton>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ResourceDiagnosticsStep1
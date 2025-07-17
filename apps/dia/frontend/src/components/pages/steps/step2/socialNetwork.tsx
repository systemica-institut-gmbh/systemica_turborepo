import {
  FormControl,
  Grid,
  IconButton,
  MenuItem,
  Select,
  Typography,
  SelectChangeEvent,
} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { Delete } from "@mui/icons-material";
import { StepsContext } from "@context/steps.context";
import CssTextField from "@components/common/cssTextField";
import { SocialNetworkItem, SocialNetworkStep } from "@app-types/social-network";

interface ExtendedSocialNetworkItem extends SocialNetworkItem {
  positive: boolean;
}

const SocialNetworkStep2 = ({ nextClicked }: { nextClicked: boolean }) => {
  const [flgNxtPos, setFlgNxtPos] = useState(true);
  const [flgNxtNeg, setFlgNxtNeg] = useState(true);
  const { state, dispatch } = useContext(StepsContext);
  const initialObj: ExtendedSocialNetworkItem = {
    name: "",
    gender: "",
    age: "",
    contactFrequency: "",
    relationshipType: "",
    relationshipDuration: "",
    relationshipQuality: "",
    positive: false
  };

  const [sozialeNetzwerPositive, setSozialeNetzwerPositive] = useState(
    state?.step2?.data?.positive && state?.step2?.data?.positive?.length > 0
      ? state?.step2?.data?.positive
      : [{ ...initialObj, positive: true }]
  );

  const [sozialeNetzwerNegative, setSozialeNetzwerNegative] = useState(
    state?.step2?.data?.negative && state?.step2?.data?.negative?.length > 0
      ? state?.step2?.data?.negative
      : [{ ...initialObj, positive: false }]
  );

  const handleAddMore = (event: React.MouseEvent<HTMLButtonElement>, positive_nagative: number) => {
    event.preventDefault();

    const updatedArray =
      positive_nagative === 1 ? sozialeNetzwerPositive : sozialeNetzwerNegative;
    const updatedState =
      positive_nagative === 1
        ? setSozialeNetzwerPositive
        : setSozialeNetzwerNegative;

    const updatedArrayCopy = [
      ...updatedArray,
      { ...initialObj, positive: positive_nagative === 1 ? true : false },
    ];
    updatedState(updatedArrayCopy);
  };


  const handleRemove = (event: React.MouseEvent<HTMLButtonElement>, index: number, flag: number) => {
    event.preventDefault();
    if (flag === 1) {
      setSozialeNetzwerPositive((prev) => prev.filter((_, i) => i !== index));
    } else if (flag === 0) {
      setSozialeNetzwerNegative((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectChangeEvent<string>,
    index: number,
    flag: number
  ) => {
    const inputName = e?.target?.name;
    const value = e?.target?.value;
    if (value) {
      if (flag === 1) {
        setFlgNxtPos(false);
      } else if (flag === 0) {
        setFlgNxtNeg(false);
      }
    }

    const updateFunction =
      flag === 1 ? setSozialeNetzwerPositive : setSozialeNetzwerNegative;
    const updatedArray =
      flag === 1 ? [...sozialeNetzwerPositive] : [...sozialeNetzwerNegative];

    const insideUpdate = updatedArray[index];
    if (!insideUpdate) return;

    // Update the field directly since we're using the type field names
    if (inputName) {
      insideUpdate[inputName as keyof SocialNetworkItem] = value;
    }
    updatedArray[index] = insideUpdate;

    updateFunction(updatedArray);
  };

  const validateAge = (age: number): boolean => {
    return (!isNaN(age) && age >= 0 && age <= 100);
  };

  useEffect(() => {
    const stepData: SocialNetworkStep = {
      ...state?.step2,
      data: {
        positive: sozialeNetzwerPositive,
        negative: sozialeNetzwerNegative,
      },
      stepName: state?.step2?.stepName || "Soziale Netzwerkdiagnostik"
    };

    dispatch({
      type: "STEP2",
      payload: stepData
    });
  }, [sozialeNetzwerPositive, sozialeNetzwerNegative]);

  return (
    <>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }}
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
            Im Folgenden möchten wir Ihnen einige Fragen zu Ihrem sozialen
            Umfeld stellen. Es ist dabei bekannt, dass das soziale Umfeld einen
            wesentlichen Anteil zur Entstehung und Aufrechterhaltung von
            psychischen Symptomen beiträgt. Ihr soziales Umfeld lässt sich dabei
            typischerweise sowohl durch die Anzahl bedeutsamer Personen, als
            auch die daraus resultierende Beziehungsqualität beschreiben.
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
            Bitte benennen Sie die Personen mit Ihrem Vornamen und der Abkürzung
            Ihres Nachnamens. Bspw. „
            <span className='font-medium' style={{ color: "#1E9091" }}>
              Martin D.
            </span>
            “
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
              mt: 3,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}
          >
            Soziale Netzwerkdiagnostik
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
            Wer unterstützt Sie, wer gibt Ihnen Sicherheit und löst in Ihnen
            Wohlbefinden aus?
          </Typography>
        </Grid>
      </Grid>

      <div className='scrollable-box-container'>
        <div
          className={`input-group flex gap-2 pt-3 items-center`}
          key={`resource`}
        >
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts pb-2'>
              Name
            </div>
            {state?.step2?.data?.positive.map((item, i) => {
              const checkError =
                (item.name === "" &&
                  (item.gender !== "" ||
                    item?.age !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtPos === true && i === 0);
              return (
                <CssTextField
                  key={`name${i}`}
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
                  name='name'
                  type='text'
                  className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500'
                  style={{
                    width: 120,
                    minHeight: 56,
                    height: "auto",
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                  onChange={(e) => handleChange(e, i, 1)}
                  value={item?.name}
                  multiline
                  rows={1}
                />
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Geschlecht</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (mwd)
              </p>
            </div>
            {state?.step2?.data?.positive.map((item, i) => {
              const checkError =
                (item.gender === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtPos === true && i === 0);
              return (
                <FormControl key={`gender${i}`}>
                  <Select
                    sx={{
                      "& .MuiSelect-select": {
                        overflow: "unset !important",
                        padding: "16.5px 9px",
                      },
                    }}
                    name='gender'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='Geschlecht'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 85,
                    }}
                    value={item?.gender}
                    onChange={(e) => handleChange(e, i, 1)}
                  >
                    <MenuItem value={"Männlich"}>Männlich</MenuItem>
                    <MenuItem value={"Weiblich"}>Weiblich</MenuItem>
                    <MenuItem value={"Divers"}>Divers</MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center pb-2'>Alter</p>
            </div>
            {state?.step2?.data?.positive.map((item, i) => {
              const age = item?.age !== "" ? parseInt(item?.age) : NaN;
              const checkError =
                ((item?.name !== "" ||
                  item.gender !== "" ||
                  item?.contactFrequency !== "" ||
                  item?.relationshipDuration !== "" ||
                  item.relationshipQuality !== "" ||
                  item?.relationshipType !== "") &&
                  item?.age === "") ||
                (!isNaN(age) && (age < 0 || age > 100)) ||
                (nextClicked === true && flgNxtPos === true && i === 0);
              return (
                <CssTextField
                  key={`age${i}`}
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
                  name='age'
                  type='text'
                  className='px-2 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500'
                  style={{
                    width: 51,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                  onChange={(e) => handleChange(e, i, 1)}
                  value={item?.age}
                />
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>contactFrequency</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (gering, moderat, stark)
              </p>
            </div>
            {state?.step2?.data?.positive.map((item, i) => {
              const checkError =
                (item.contactFrequency === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtPos === true && i === 0);
              return (
                <FormControl key={`contactFrequency${i}`}>
                  <Select
                    name='contactFrequency'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='contactFrequency'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 134,
                    }}
                    value={item?.contactFrequency}
                    onChange={(e) => handleChange(e, i, 1)}
                  >
                    <MenuItem value={"gering"}>gering</MenuItem>
                    <MenuItem value={"moderat"}>moderat</MenuItem>
                    <MenuItem value={"stark"}>stark</MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>relationshipType</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (Bekannte:r, Kolleg:in, Freund:in,...)
              </p>
            </div>
            {state?.step2?.data?.positive.map((item, i) => {
              const checkError =
                (item.relationshipType === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipDuration !== "")) ||
                (nextClicked === true && flgNxtPos === true && i === 0);
              return (
                <CssTextField
                  key={`relationshipType${i}`}
                  sx={{
                    "& legend": { display: "none" },
                    "& fieldset": {
                      top: 0,
                      borderWidth: "2px",
                      borderColor: "transparent",
                    },
                    "& .MuiOutlinedInput-root:hover fieldset": {
                      borderColor: "#44A6A7",
                    },
                    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                      borderColor: "#44A6A7",
                    },
                    "& input": {
                      textAlign: "center",
                    },
                  }}
                  name='relationshipType'
                  type='text'
                  className='px-2 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500'
                  style={{
                    width: 165,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                  onChange={(e) => handleChange(e, i, 1)}
                  value={item?.relationshipType}
                />
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>relationshipDuration</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (kurz,mehrjährig,ewig)
              </p>
            </div>
            {state?.step2?.data?.positive.map((item, i) => {
              const checkError =
                (item.relationshipDuration === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtPos === true && i === 0);
              return (
                <FormControl key={`relationshipDuration${i}`}>
                  <Select
                    name='relationshipDuration'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='relationshipDuration'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 207,
                    }}
                    value={item?.relationshipDuration}
                    onChange={(e) => handleChange(e, i, 1)}
                  >
                    <MenuItem value={"kurz"}>kurz</MenuItem>
                    <MenuItem value={"mehrjährig"}>mehrjährig</MenuItem>
                    <MenuItem value={"ewig"}>ewig</MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Qualität der Unterstützung</p>
              <p
                className='pinnerText text-center'
                style={{ marginTop: "-5px" }}
              >
                (eher gut, gut, sehr gut)
              </p>
            </div>
            {state?.step2?.data?.positive.map((item, i) => {
              const checkError =
                (item.relationshipQuality === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item.relationshipDuration !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtPos === true && i === 0);
              return (
                <FormControl style={{ display: "initial" }} key={`quality${i}`}>
                  <Select
                    name='relationshipQuality'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='Qualität der Unterstützung'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 218,
                    }}
                    value={item?.relationshipQuality}
                    onChange={(e) => handleChange(e, i, 1)}
                  >
                    <MenuItem value={"eher gut"}>eher gut</MenuItem>
                    <MenuItem value={"gut"}>gut</MenuItem>
                    <MenuItem value={"sehr gut"}>sehr gut</MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            {state?.step2?.data?.positive.map((item, i) => {
              return (
                <div
                  key={`remove${i}`}
                  className={`text-center ${i === 0 ? "mt-0 mb-[-50px] ml-[-40px]" : "mrtmtb"
                    }`}
                >
                  <IconButton
                    sx={{
                      backgroundColor: "transparent !important",
                      padding: 0,
                    }}
                    color='error'
                    aria-label='Remove'
                    onClick={(event) => i > 0 && handleRemove(event, i, 1)}
                  >
                    {i > 0 && <Delete />}
                  </IconButton>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className='flex-col justify-start text-center items-center inline-flex gap-5 btnwhitebg w-full pt-4 addMore'>
        <button
          className='border font-normal border-dashed border-gray-300 rounded-lg bg-white py-2 interFonts w-full text-gray-500 h-14'
          onClick={(e) => handleAddMore(e, 1)}
          style={{ lineHeight: "20px" }}
        >
          Bitte klicken, um eine weitere Person hinzuzufügen
        </button>
      </div>

      <Grid container sx={{ pt: 3 }}>
        <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }}>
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
            Wen oder was erleben Sie als problematisch, herausfordernd,
            schwierig und belastend, sodass Sie sich eine Veränderung wünschen?
          </Typography>
        </Grid>
      </Grid>

      <div className='scrollable-box-container'>
        <div
          className={`input-group flex gap-2 pt-3 items-center`}
          key={`resource1`}
        >
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts pb-2'>
              Name
            </div>
            {(state?.step2?.data?.negative ?? []).map((item, i) => {
              const checkError =
                (item.name === "" &&
                  (item.gender !== "" ||
                    item?.age !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtNeg === true && i === 0);
              return (
                <CssTextField
                  key={`name${i}`}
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
                  name='name'
                  type='text'
                  className='px-3 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500'
                  style={{
                    width: 120,
                    minHeight: 56,
                    height: "auto",
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                  onChange={(e) => handleChange(e, i, 0)}
                  value={item?.name}
                  multiline
                  rows={1}
                />
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Geschlecht</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (mwd)
              </p>
            </div>
            {(state?.step2?.data?.negative ?? []).map((item, i) => {
              const checkError =
                (item.gender === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.contactFrequency !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtNeg === true && i === 0);
              return (
                <FormControl key={`gender${i}`}>
                  <Select
                    sx={{
                      "& .MuiSelect-select": {
                        overflow: "unset !important",
                      },
                    }}
                    name='gender'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='Geschlecht'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 85,
                    }}
                    value={item?.gender}
                    onChange={(e) => handleChange(e, i, 0)}
                  >
                    <MenuItem value={"Männlich"}>Männlich</MenuItem>
                    <MenuItem value={"Weiblich"}>Weiblich</MenuItem>
                    <MenuItem value={"Divers"}>Divers</MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center pb-2'>Alter</p>
            </div>
            {(state?.step2?.data?.negative ?? []).map((item, i) => {
              const age = item?.age !== "" ? parseInt(item?.age) : NaN;
              const checkError =
                ((item?.name !== "" ||
                  item.gender !== "" ||
                  item?.contactFrequency !== "" ||
                  item?.relationshipDuration !== "" ||
                  item.relationshipQuality !== "" ||
                  item?.relationshipType !== "") &&
                  item?.age === "") ||
                (!isNaN(age) && (age < 0 || age > 100)) ||
                (nextClicked === true && flgNxtNeg === true && i === 0);
              return (
                <CssTextField
                  key={`age${i}`}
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
                  name='age'
                  type='text'
                  className='px-2 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500'
                  style={{
                    width: 51,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                  onChange={(e) => handleChange(e, i, 0)}
                  value={item?.age}
                />
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>contactFrequency</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (gering, moderat, stark)
              </p>
            </div>
            {(state?.step2?.data?.negative ?? []).map((item, i) => {
              const checkError =
                (item.contactFrequency === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.relationshipDuration !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtNeg === true && i === 0);
              return (
                <FormControl key={`contactFrequency${i}`}>
                  <Select
                    name='contactFrequency'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='contactFrequency'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 134,
                    }}
                    value={item?.contactFrequency}
                    onChange={(e) => handleChange(e, i, 0)}
                  >
                    <MenuItem value={"gering"}>gering</MenuItem>
                    <MenuItem value={"moderat"}>moderat</MenuItem>
                    <MenuItem value={"stark"}>stark</MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>relationshipType</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (Bekannte:r, Kolleg:in, Freund:in,...)
              </p>
            </div>
            {(state?.step2?.data?.negative ?? []).map((item, i) => {
              const checkError =
                (item.relationshipType === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipDuration !== "")) ||
                (nextClicked === true && flgNxtNeg === true && i === 0);
              return (
                <CssTextField
                  key={`relationshipType${i}`}
                  sx={{
                    "& legend": { display: "none" },
                    "& fieldset": {
                      top: 0,
                      borderWidth: "2px",
                      borderColor: "transparent",
                    },
                    "& .MuiOutlinedInput-root:hover fieldset": {
                      borderColor: "#44A6A7",
                    },
                    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                      borderColor: "#44A6A7",
                    },
                    "& input": {
                      textAlign: "center",
                    },
                  }}
                  name='relationshipType'
                  type='text'
                  className='px-2 py-4 bg-white rounded-lg box-wdth-hgt text-gray-500'
                  style={{
                    width: 165,
                    height: 56,
                    boxShadow: "0px 0px 10px 0px rgba(17, 17, 17, 0.15)",
                  }}
                  onChange={(e) => handleChange(e, i, 0)}
                  value={item?.relationshipType}
                />
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>relationshipDuration</p>
              <p className='pinnerText' style={{ marginTop: "-5px" }}>
                (kurz, mehrjährig, ewig)
              </p>
            </div>
            {(state?.step2?.data?.negative ?? []).map((item, i) => {
              const checkError =
                (item.relationshipDuration === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item.relationshipQuality !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtNeg === true && i === 0);
              return (
                <FormControl key={`relationshipDuration${i}`}>
                  <Select
                    name='relationshipDuration'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='relationshipDuration'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 215,
                    }}
                    value={item?.relationshipDuration}
                    onChange={(e) => handleChange(e, i, 0)}
                  >
                    <MenuItem value={"kurz"}>kurz</MenuItem>
                    <MenuItem value={"mehrjährig"}>mehrjährig</MenuItem>
                    <MenuItem value={"ewig"}>ewig</MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>

          <div className='flex-col justify-start items-center inline-flex gap-3'>
            <div className='text-gray-700 text-md font-semibold metropolisFonts'>
              <p className='text-center'>Qualität der Belastung</p>
              <p
                className='pinnerText text-center'
                style={{ marginTop: "-5px" }}
              >
                (eher belastend, belastend, sehr belastend)
              </p>
            </div>
            {(state?.step2?.data?.negative ?? []).map((item, i) => {
              const checkError =
                (item.relationshipQuality === "" &&
                  (item.name !== "" ||
                    item?.age !== "" ||
                    item?.gender !== "" ||
                    item?.contactFrequency !== "" ||
                    item.relationshipDuration !== "" ||
                    item?.relationshipType !== "")) ||
                (nextClicked === true && flgNxtNeg === true && i === 0);
              return (
                <FormControl key={`quality${i}`} style={{ display: "initial" }}>
                  <Select
                    name='relationshipQuality'
                    labelId='demo-simple-select-label'
                    id='demo-simple-select'
                    label='Qualität der Belastung'
                    className='bg-white rounded-lg box-wdth-hgt text-gray-500 custom-select'
                    style={{
                      borderRadius: checkError ? "4px" : "0.5rem",
                      borderWidth: "2px",
                      borderColor: checkError ? "#d32f2f" : "transparent",
                      width: 205,
                    }}
                    value={item?.relationshipQuality}
                    onChange={(e) => handleChange(e, i, 0)}
                  >
                    <MenuItem value={"eher belastend"}>
                      eher belastend
                    </MenuItem>
                    <MenuItem value={"belastend"}>belastend</MenuItem>
                    <MenuItem value={"sehr belastend"}>
                      sehr belastend
                    </MenuItem>
                  </Select>
                </FormControl>
              );
            })}
          </div>
          <div className='flex-col justify-start items-center inline-flex gap-3'>
            {(state?.step2?.data?.negative ?? []).map((_, i) => (
              <div
                key={`remove1${i}`}
                className={`text-center ${i === 0 ? "mt-0 mb-[-50px] ml-[-40px]" : "mrtmtb"}`}
              >
                <IconButton
                  sx={{
                    backgroundColor: "transparent !important",
                    padding: 0,
                  }}
                  color='error'
                  aria-label='Remove'
                  onClick={(event) => i > 0 && handleRemove(event, i, 0)}
                >
                  {i > 0 && <Delete />}
                </IconButton>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='flex-col justify-start text-center items-center inline-flex gap-5 btnwhitebg w-full pt-4 addMore'>
        <button
          className='border font-normal border-dashed border-gray-300 rounded-lg bg-white py-2 interFonts w-full text-gray-500 h-14'
          onClick={(e) => handleAddMore(e, 0)}
          style={{ lineHeight: "20px" }}
        >
          Bitte klicken, um eine weitere Person hinzuzufügen
        </button>
      </div>
    </>
  );
};
export default SocialNetworkStep2;

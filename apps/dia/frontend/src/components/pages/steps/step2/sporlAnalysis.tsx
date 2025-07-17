import { Grid, Typography } from "@mui/material";
import { StepsContext } from "@context/steps.context";
import { useContext } from "react";
import CssTextField from "@components/common/cssTextField";
import { useEffect } from "react";
import { SporlAnalysisData } from "@app-types/sporl-analysis";

const SporlAnalysisStep2 = ({ nextClicked, setNextClicked }: { nextClicked: boolean, setNextClicked: (nextClicked: boolean) => void }) => {
  const { state, dispatch } = useContext(StepsContext);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const inputName = e?.target?.name as keyof SporlAnalysisData;
    const value = e?.target?.value;
    const updatedData = { ...state?.step4?.data } as SporlAnalysisData;
    updatedData[inputName] = value;

    dispatch({
      type: "STEP4",
      payload: { ...state?.step4, data: updatedData, stepName: "SPORL-Analyse" },
    });

    if (value) {
      setNextClicked(false);
    }
  };

  useEffect(() => {
    const step4Data = state?.step4?.data;
    dispatch({
      type: "STEP4",
      payload: {
        ...state?.step4,
        stepName: "SPORL-Analyse",
        data: {
          situation1: step4Data?.situation1 || "",
          situation2: step4Data?.situation2 || "",
          situation3: step4Data?.situation3 || "",
          problem1: step4Data?.problem1 || "",
          problem2: step4Data?.problem2 || "",
          problem3: step4Data?.problem3 || "",
          orientation1: step4Data?.orientation1 || "",
          orientation2: step4Data?.orientation2 || "",
          orientation3: step4Data?.orientation3 || "",
          solution1: step4Data?.solution1 || "",
          solution2: step4Data?.solution2 || "",
          solution3: step4Data?.solution3 || "",
          solution4: step4Data?.solution4 || "",
          solution5: step4Data?.solution5 || "",
        },
      },
    });
  }, []);

  const isValidField = (fieldName: keyof SporlAnalysisData) => {
    const step4Data = state?.step4?.data as SporlAnalysisData | undefined;
    return (
      (step4Data &&
        step4Data[fieldName] === "" &&
        Object.keys(step4Data)
          .filter((key) => key !== fieldName)
          .some((key) => step4Data[key as keyof SporlAnalysisData] !== "")) ||
      (nextClicked && step4Data?.[fieldName] === "")
    );
  };

  const boxStyleConfig = (fieldName: keyof SporlAnalysisData, minHeight = "115px") => {
    return {
      "& legend": { display: "none" },
      "& fieldset": {
        top: 0,
        borderWidth: isValidField(fieldName) ? "2px" : "1px",
        borderColor: isValidField(fieldName) ? "#d32f2f" : "#8E959D",
      },
      "& .MuiInputBase-multiline": {
        borderRadius: "6px",
        paddingLeft: "11px",
        paddingRight: "12px",
        paddingBottom: "12px",
      },
      "& .MuiOutlinedInput-root:hover fieldset": {
        borderColor: isValidField(fieldName) ? "#d32f2f" : "#44A6A7",
      },
      "& .MuiOutlinedInput-root.Mui-focused fieldset": {
        borderColor: isValidField(fieldName) ? "#d32f2f" : "#44A6A7",
      },
      "& input": {
        textAlign: "center",
      },
      "& textarea": {
        resize: "none",
        minHeight: minHeight,
        color: "#6F7680",
        fontFamily: "Inter",
        fontSize: "16px",
        fontStyle: "normal",
        fontWeight: 400,
        lineHeight: "26px",
        flexGrow: 1,
      },
    };
  };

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
            SPORL-Analyse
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
            Bitte füllen Sie die folgenden Felder gewissenhaft und sorgsam aus.
            Bitte lassen Sie sich ausreichend Zeit.
          </Typography>
        </Grid>
      </Grid>

      <Grid container spacing={0} sx={{ pt: 3 }} className='systemanMainGrid'>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-3 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Situation
              </p>
            </div>
            <div className='flex-col justify-start inline-flex'>
              <div
                className='placeholder-input-container w-full'
                style={{ display: "flex", flexDirection: "column" }}
              >
                <CssTextField
                  sx={boxStyleConfig("situation1")}
                  type='text'
                  multiline
                  className='w-full multilinecls40'
                  name='situation1'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.situation1}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""}`}
                >
                  Was ist passiert?
                </div>
              </div>
            </div>

            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("situation2")}
                  type='text'
                  multiline
                  className='w-full multilinecls40'
                  name='situation2'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.situation2}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.situation2 ? "input-has-value" : ""}`}
                >
                  Wer war alles beteiligt?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("situation3", "100px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='situation3'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.situation3}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.situation3 ? "input-has-value" : ""}`}
                >
                  Wie häufig passiert das gefühlt ähnlich oder gleich?
                </div>
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-3 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts xs:pt-10 sm:pt-10 md:pt-0 pt-0'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Problem
              </p>
            </div>
            <div className='flex-col justify-start inline-flex'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("problem1", "95px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='problem1'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.problem1}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.problem1 ? "input-has-value" : ""}`}
                >
                  Warum ist es problematisch oder herausfordernd?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("problem2", "95px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='problem2'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.problem2}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.problem2 ? "input-has-value" : ""}`}
                >
                  Welche Ideen haben Sie, warum Sie so reagieren?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-3 w-full pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("problem3", "100px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='problem3'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.problem3}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.problem3 ? "input-has-value" : ""}`}
                >
                  Wer definiert es als Problem? Wer nicht?
                </div>
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-3 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts xs:pt-10 sm:pt-10 md:pt-0 pt-0'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Reaktion
              </p>
            </div>
            <div className='flex-col justify-start inline-flex'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("orientation1", "95px")}
                  type='text'
                  multiline
                  className='w-full multilinecls-60'
                  name='orientation1'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.orientation1}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.orientation1 ? "input-has-value" : ""}`}
                >
                  Was haben Sie gefühlt?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-3 w-full pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("orientation2", "75px")}
                  type='text'
                  multiline
                  className='w-full multilinecls80'
                  name='orientation2'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.orientation2}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.orientation2 ? "input-has-value" : ""}`}
                >
                  Wie haben Sie reagiert und sich verhalten? Was haben Sie
                  gemacht?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-3 w-full pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("orientation3", "100px")}
                  type='text'
                  multiline
                  className='w-full multilinecls-60'
                  name='orientation3'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.orientation3}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.orientation3 ? "input-has-value" : ""}`}
                >
                  Was haben Sie gedacht? Was kamen Ihnen für Gedanken?
                </div>
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left sporlMain'
        >
          <div className='flex-col justify-start inline-flex gap-3 w-full'>
            <div className='text-gray-700 text-lg font-semibold metropolisFonts xs:pt-10 sm:pt-10 md:pt-0 pt-0'>
              <p className='lg:text-center md:text-center sm:text-left xs:text-left'>
                Lösung
              </p>
            </div>
            <div className='flex-col justify-start inline-flex'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("solution1", "75px")}
                  type='text'
                  multiline
                  className='w-full multilinecls80'
                  name='solution1'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.solution1}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.solution1 ? "input-has-value" : ""}`}
                  style={{ left: "11px" }}
                >
                  Welche kurzfristig positiven Auswirkungen gibt es? Was löst
                  Ihre Reaktion?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("solution2", "95px")}
                  type='text'
                  multiline
                  className='w-full multilinecls60'
                  name='solution2'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.solution2}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.solution2 ? "input-has-value" : ""}`}
                >
                  Welche langfristigen Auswirkungen gibt es?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("solution3", "120px")}
                  type='text'
                  multiline
                  className='w-full multilinecls40'
                  name='solution3'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.solution3}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.solution3 ? "input-has-value" : ""}`}
                >
                  Was hindert Sie am Weiterkommen?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-3 w-full pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("solution4", "80px")}
                  type='text'
                  multiline
                  className='w-full multilinecls80'
                  name='solution4'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.solution4}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.solution4 ? "input-has-value" : ""}`}
                >
                  Wie sähe eine ideale Lösung oder ein besserer Umgang mit dem
                  Problem für Sie aus?
                </div>
              </div>
            </div>
            <div className='flex-col justify-start inline-flex gap-3 w-full pt-0.75'>
              <div className='placeholder-input-container'>
                <CssTextField
                  sx={boxStyleConfig("solution5", "80px")}
                  type='text'
                  multiline
                  className='w-full multilinecls80'
                  name='solution5'
                  onChange={(e) => handleChange(e)}
                  value={state?.step4?.data?.solution5}
                />
                <div
                  className={`custom-placeholder ${state?.step4?.data?.solution5 ? "input-has-value" : ""}`}
                >
                  Was haben Sie schon versucht und unternommen, um anders zu
                  reagieren?
                </div>
              </div>
            </div>
          </div>
        </Grid>
      </Grid>
    </>
  );
};
export default SporlAnalysisStep2;

import { Grid, Typography } from "@mui/material";
import { useContext, useEffect } from "react";
import { StepsContext } from "@context/steps.context";
import CssTextField from "@components/common/cssTextField";
import { SystemAnalysisData } from "@app-types/system-analysis";

const SystemAnalysisStep2 = ({ nextClicked, setNextClicked }: { nextClicked: boolean, setNextClicked: (nextClicked: boolean) => void }) => {
  const { state, dispatch } = useContext(StepsContext);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const inputName = e?.target?.name;
    const value = e?.target?.value;

    if (!inputName) return;

    const updatedData: SystemAnalysisData = {
      ...state?.step5?.data,
      [inputName]: value || ""
    } as SystemAnalysisData;

    dispatch({
      type: "STEP5",
      payload: {
        ...state?.step5,
        data: updatedData,
        stepName: state?.step5?.stepName || "Systemanalyse"
      },
    });

    if (value) {
      setNextClicked(false);
    }
  };

  useEffect(() => {
    const step5Data = state?.step5?.data;
    const initialData: SystemAnalysisData = {
      contextFactor1: step5Data?.contextFactor1 || "",
      contextFactor2: step5Data?.contextFactor2 || "",
      contextFactor3: step5Data?.contextFactor3 || "",
      stressFactor1: step5Data?.stressFactor1 || "",
      stressFactor2: step5Data?.stressFactor2 || "",
      stressFactor3: step5Data?.stressFactor3 || "",
      resourceAnalysis1: step5Data?.resourceAnalysis1 || "",
      resourceAnalysis2: step5Data?.resourceAnalysis2 || "",
      disorderPattern1: step5Data?.disorderPattern1 || "",
      disorderPattern2: step5Data?.disorderPattern2 || "",
      interpersonalPattern1: step5Data?.interpersonalPattern1 || "",
      interpersonalPattern2: step5Data?.interpersonalPattern2 || "",
      interpersonalPattern3: step5Data?.interpersonalPattern3 || "",
      problemSolvingPattern: step5Data?.problemSolvingPattern || "",
      meaningAttribution: step5Data?.meaningAttribution || "",
      symptomAsReaction: step5Data?.symptomAsReaction || "",
      jointProblemDef1: step5Data?.jointProblemDef1 || "",
      jointProblemDef2: step5Data?.jointProblemDef2 || "",
    };

    dispatch({
      type: "STEP5",
      payload: {
        ...state?.step5,
        data: initialData,
        stepName: state?.step5?.stepName || "Systemanalyse"
      },
    });
  }, []);

  const isValidField = (fieldName: keyof SystemAnalysisData) => {
    const step5Data = state?.step5?.data;
    return (
      (step5Data &&
        step5Data[fieldName] === "" &&
        Object.keys(step5Data)
          .filter((key) => key !== fieldName)
          .some((key) => step5Data[key as keyof SystemAnalysisData] !== "")) ||
      (nextClicked && step5Data?.[fieldName] === "")
    );
  };

  const boxStyleConfig = (fieldName: keyof SystemAnalysisData, minHeight = "115px") => {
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
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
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
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bitte lassen Sie sich ausreichend Zeit und beantworten Sie die
            Fragen so ausführlich und vollständig, wie Ihnen möglich.
          </Typography>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Kontextfaktoren
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bei Kontextfaktoren handelt es sich um Ihre aktuelle Lebenswelt und
            Ihr unmittelbares Umfeld (bspw. Wohnen, Arbeit, Beziehungen, etc.).
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("contextFactor1")}
                type='text'
                multiline
                className='w-full multilinecls40'
                name='contextFactor1'
                value={state?.step5?.data?.contextFactor1}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Wo wohnen Sie?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("contextFactor2")}
                type='text'
                multiline
                className='w-full multilinecls40'
                name='contextFactor2'
                value={state?.step5?.data?.contextFactor2}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Was arbeiten Sie?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("contextFactor3", "95px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='contextFactor3'
                value={state?.step5?.data?.contextFactor3}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Mit welchen Menschen haben Sie zu tun?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Belastende Faktoren
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bei belastenden Faktoren handelt es sich um „aktuelle belastende
            Faktoren und Aspekte“, „auslösende Umstände“ sowie „frühere
            Belastungen“.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("stressFactor1", "95px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='stressFactor1'
                value={state?.step5?.data?.stressFactor1}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte benennen Sie aktuelle Belastungen.
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("stressFactor2", "95px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='stressFactor2'
                value={state?.step5?.data?.stressFactor2}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte benennen Sie auslösende Umstände.
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("stressFactor3", "95px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='stressFactor3'
                value={state?.step5?.data?.stressFactor3}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte benennen Sie frühere Belastungen.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Ressourcenanalyse
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bei Ressourcen handelt es sich um „Kraftquellen“ bzw. Möglichkeiten
            Ihre Energie wieder aufzutanken.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("resourceAnalysis1", "95px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='resourceAnalysis1'
                value={state?.step5?.data?.resourceAnalysis1}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Was sind Ihre persönlichen Ressourcen?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("resourceAnalysis2", "95px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='resourceAnalysis2'
                value={state?.step5?.data?.resourceAnalysis2}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Was gibt Ihnen Kraft?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Störungsrelevante Muster
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bei störungsrelevanten Mustern werden „körperliche Muster“ (bspw.
            Schmerzen, Unruhe, etc.) und „innerpsychische Muster“ (bspw.
            Gefühle, Gedanken, etc.) unterschieden.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("disorderPattern1", "95px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='disorderPattern1'
                value={state?.step5?.data?.disorderPattern1}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte benennen Sie körperliche Muster.
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("disorderPattern2", "75px")}
                type='text'
                multiline
                className='w-full multilinecls80'
                name='disorderPattern2'
                value={state?.step5?.data?.disorderPattern2}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte benennen Sie innerpsychische Muster, wie wiederkehrende
                belastende Gefühle und Gedanken.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Zwischenmenschliche Muster
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bei zwischenmenschlichen Mustern werden „Interaktionsmuster“ (bspw.
            schüchtern, zurückhaltend, impulsiv, etc.), „Kommunikationsmuster“
            (bspw. fordernd, harsch, emotional, etc.) und „Beziehungsstrukturen“
            (bspw. feste, lange, kurze, lose, tiefe, oberflächliche, etc.)
            unterschieden
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("interpersonalPattern1", "95px")}
                type='text'
                multiline
                className='w-full multilinecls-60'
                name='interpersonalPattern1'
                value={state?.step5?.data?.interpersonalPattern1}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Welche Interaktionsmuster mit anderen kennen Sie von sich?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("interpersonalPattern2", "95px")}
                type='text'
                multiline
                className='w-full multilinecls-60'
                name='interpersonalPattern2'
                value={state?.step5?.data?.interpersonalPattern2}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Welche Kommunikationsmuster mit anderen kennen Sie von sich?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("interpersonalPattern3", "95px")}
                type='text'
                multiline
                className='w-full multilinecls-60'
                name='interpersonalPattern3'
                value={state?.step5?.data?.interpersonalPattern3}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Wie leben Sie Ihre zwischenmenschlichen Beziehungen?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Problemfördernde Muster und Lösungsversuche
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bei problemfördernden Mustern und Lösungsversuchen handelt es sich
            um Ihre bisherigen Lösungsversuche von Problemen und
            Herausforderungen (bspw. Abgrenzung, Trennung, Vermeidung,
            Veränderungen, etc.) oder Muster, die problematisches Erleben und
            Verhalten aufrechterhalten und Veränderungen nicht zulassen (bspw.
            gleiche Orte, Rituale, Personen, etc.)
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("problemSolvingPattern", "70px")}
                type='text'
                multiline
                className='w-full multilinecls-80'
                name='problemSolvingPattern'
                value={state?.step5?.data?.problemSolvingPattern}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte beschreiben Sie Ihre problemfördernden aufrechterhaltenden
                Muster und Lösungsversuche.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Bedeutungsgebungen
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Bedeutungsgebungen meint, welche Bedeutung und Interpretation Sie
            und andere in ihr problematisches Erleben und Verhalten eingeben
            (bspw. dient der Verarbeitung von XYZ, dient dem Stressabbau, dient
            der Verdrängung, etc.)
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("meaningAttribution", "65px")}
                type='text'
                multiline
                className='w-full multilinecls--80'
                name='meaningAttribution'
                value={state?.step5?.data?.meaningAttribution}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte benennen Sie Ihre Bedeutungsgebungen, Interpretationen und
                Grundannahmen über sich, die Welt und die Zukunft.
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Symptom als Reaktion, Krisen
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Symptome können zum Beispiel als eine Reaktion auf eine Krise
            auftreten.
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("symptomAsReaction", "65px")}
                type='text'
                multiline
                className='w-full multilinecls--80'
                name='symptomAsReaction'
                value={state?.step5?.data?.symptomAsReaction}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Bitte benennen Sie Gründe und Krisen für Ihre persönlichen
                Symptome. Worauf haben Sie Ihrer Ansicht nach reagiert?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>

      <Grid container>
        <Grid
          size={{ xs: 12, sm: 6, md: 6, xl: 6 }}
          className='pedding-0'
          sx={{ pl: 1, pr: 1, pt: 1 }}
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
            Gemeinsam entwickelte Problemdefinition
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 10, md: 9, xl: 9 }}>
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
            Eine gemeinsam entwickelte Problemdefinition (Anliegen) beinhaltet
            ein Ziel zur gemeinsamen Bearbeitung im Rahmen der Behandlung (bspw.
            weniger Anspannung, mehr Freizeitaktivitäten, bessere Tagesstruktur,
            etc.)
          </Typography>
        </Grid>
      </Grid>
      <Grid
        container
        spacing={0}
        sx={{ pt: 3, gap: 1.5 }}
        className='systemanMainGrid'
      >
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("jointProblemDef1", "85px")}
                type='text'
                multiline
                className='w-full multilinecls80'
                name='jointProblemDef1'
                value={state?.step5?.data?.jointProblemDef1}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Was empfinden Sie als Problem und wie möchten Sie sich im Rahmen
                der Behandlung weiterentwickeln?
              </div>
            </div>
          </div>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 4, md: 3, xl: 3 }}
          className='md:text-left xs:text-left sm:text-left'
        >
          <div className='flex-col justify-start items-center inline-flex gap-3 w-full'>
            <div className='placeholder-input-container w-full'>
              <CssTextField
                sx={boxStyleConfig("jointProblemDef2", "105px")}
                type='text'
                multiline
                className='w-full multilinecls60'
                name='jointProblemDef2'
                value={state?.step5?.data?.jointProblemDef2}
                onChange={(e) => handleChange(e)}
              />
              <div
                className={`custom-placeholder ${state?.step4?.data?.situation1 ? "input-has-value" : ""
                  }`}
              >
                Wie sähe die für Sie ideale Lösung aus?
              </div>
            </div>
          </div>
        </Grid>
      </Grid>
    </>
  );
};
export default SystemAnalysisStep2;

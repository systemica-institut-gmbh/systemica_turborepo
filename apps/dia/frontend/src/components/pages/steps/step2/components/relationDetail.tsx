import { StepsContext } from "@context/steps.context";
import { Grid, Typography } from "@mui/material";
import { useContext, useEffect, useState } from "react";
import CssTextField from "@components/common/cssTextField";
import { ExtendedSocialNetworkItem, SocialNetworkStep } from "@app-types/social-network";

const RelationDetail = ({ step2Count }: { step2Count: number }) => {
  const { state, dispatch } = useContext(StepsContext);
  const [subPageData, setSubPageData] = useState<ExtendedSocialNetworkItem[]>([]);

  useEffect(() => {
    const mergedData = state?.step2?.data?.mergedData;
    if (mergedData && mergedData.length > 0) {
      setSubPageData(mergedData);
    } else {
      const positiveData = state?.step2?.data?.positive?.filter(
        (item) => item?.name !== ""
      ) || [];
      const negativeData = state?.step2?.data?.negative?.filter(
        (item) => item?.name !== ""
      ) || [];
      const newMergedData = [...positiveData, ...negativeData].map(item => ({
        ...item,
        question1: "",
        question2: ""
      }));
      setSubPageData(newMergedData);
    }
  }, [state?.step2?.data]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index: number,
    questionKey: keyof ExtendedSocialNetworkItem
  ) => {
    e.preventDefault();
    const updatedSubPageData = [...subPageData];
    const updatedData = updatedSubPageData[index];
    if (updatedData) {
      updatedData[questionKey] = e.target.value;
      updatedSubPageData[index] = updatedData;

      const updatedMergedData = [...updatedSubPageData];
      setSubPageData(updatedSubPageData);

      const currentData = state?.step2?.data || { positive: [], negative: [] };
      const stepData: SocialNetworkStep = {
        ...state?.step2,
        data: {
          positive: currentData.positive,
          negative: currentData.negative,
          mergedData: updatedMergedData,
        },
        stepName: state?.step2?.stepName || "Soziale Netzwerkdiagnostik"
      };

      dispatch({
        type: "STEP2",
        payload: stepData
      });
    }
  };

  const currentItem = subPageData[step2Count - 1];

  return (
    <>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}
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
            Einschätzung der Beziehungsqualität zu{" "}
            {currentItem?.name || ""}
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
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
            Was macht {currentItem?.name || ""}? Wie wirkt es auf
            Sie? Wie fühlen Sie sich dadurch? Was bewirkt es?
          </Typography>
        </Grid>
      </Grid>
      <Grid container spacing={0} className='systemanMainGrid'>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }} className='md:text-left xs:text-left sm:text-left sporlMain'>
          <CssTextField
            sx={{
              marginTop: "16px",
              "& legend": { display: "none" },
              "& fieldset": {
                top: 0,
                borderWidth: "1px",
                borderColor: "#8E959D",
              },
              "& .MuiInputBase-multiline": {
                borderRadius: "6px",
                padding: "16px 12px",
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
              "& textarea": {
                resize: "vertical",
                minHeight: "64px",
              },
            }}
            className='w-full'
            type='text'
            placeholder='Bitte beschreiben Sie so detailliert wie möglich.'
            multiline
            rows={2.5}
            name='question1'
            value={currentItem?.question1 || ""}
            onChange={(e) => handleChange(e, step2Count - 1, "question1")}
          />
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }}>
          <Typography
            className='pedding-0'
            sx={{
              pl: 1,
              pr: 1,
              mt: 3,
              fontWeight: 400,
              fontSize: 18,
              color: "#6F7680",
              fontFamily: "Inter",
              fontStyle: "normal",
              lineHeight: 1.6,
            }}
          >
            Wie gut sind Sie im Kontakt mit{" "}
            {currentItem?.name || ""}? Wie gut können Sie den
            Kontakt und die Nähe selbst bestimmen? Können Sie auch schwierige
            Situationen gemeinsam überstehen?
          </Typography>
        </Grid>
      </Grid>
      <Grid container spacing={0} className='systemanMainGrid'>
        <Grid size={{ xs: 12, sm: 12, md: 12, xl: 12 }} className='md:text-left xs:text-left sm:text-left sporlMain'>
          <CssTextField
            sx={{
              marginTop: "16px",
              "& legend": { display: "none" },
              "& fieldset": {
                top: 0,
                borderWidth: "1px",
                borderColor: "#8E959D",
              },
              "& .MuiInputBase-multiline": {
                borderRadius: "6px",
                padding: "16px 12px",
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
              "& textarea": {
                resize: "vertical",
                minHeight: "64px",
              },
            }}
            className='w-full'
            type='text'
            placeholder='Bitte beschreiben Sie so detailliert wie möglich.'
            multiline
            rows={2.5}
            name='question2'
            value={currentItem?.question2 || ""}
            onChange={(e) => handleChange(e, step2Count - 1, "question2")}
          />
        </Grid>
      </Grid>
    </>
  );
};
export default RelationDetail;

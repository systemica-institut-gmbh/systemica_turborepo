"use client";

import { StepsContext } from "@context/steps.context";
import { Grid, Typography } from "@mui/material";
import { useContext } from "react";
import OptionCard from "@ui-mui/components/optionCard"
import ResourceDiagnosticsIcon from "@components/icons/resourceDiagnosticsIcon";
import SocialNetworkDiagnosticsIcon from "@components/icons/socialNetworkDiagnosticsIcon";
import BiographicalTimelineIcon from "@components/icons/biographicalTimelineIcon";
import SPORLAnalysisIcon from "@components/icons/sporlAnalysisIcon";
import SystemAnalysisIcon from "@components/icons/systemAnalysisIcon";

interface OptionsProps {
  setActiveStep: (value: number | ((prevStep: number) => number)) => void;
}

const Options: React.FC<OptionsProps> = ({ setActiveStep }) => {
  const { dispatch } = useContext(StepsContext);

  const handleResourceDiagnostics = () => {
    dispatch({ type: "INITIAL_STATE" });
    dispatch({
      type: "STEP1",
      payload: { data: [], stepName: "Ressourcendiagnostik" },
    });
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleSocialNetworkDiagnostics = () => {
    dispatch({ type: "INITIAL_STATE" });
    dispatch({
      type: "STEP2",
      payload: { data: { positive: [], negative: [] }, stepName: "Soziale Netzwerkdiagnostik" },
    });
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBiographicalLifeline = () => {
    dispatch({ type: "INITIAL_STATE" });
    dispatch({
      type: "STEP3",
      payload: { data: [], stepName: "Biographische Lebenslinie" },
    });
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleSPORLAnalysis = () => {
    dispatch({ type: "INITIAL_STATE" });
    dispatch({
      type: "STEP4",
      payload: {
        data: {
          situation1: "",
          situation2: "",
          situation3: "",
          problem1: "",
          problem2: "",
          problem3: "",
          orientation1: "",
          orientation2: "",
          orientation3: "",
          solution1: "",
          solution2: "",
          solution3: "",
          solution4: "",
          solution5: ""
        },
        stepName: "SPORL-Analyse"
      },
    });
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleSystemAnalysis = () => {
    dispatch({ type: "INITIAL_STATE" });
    dispatch({
      type: "STEP5",
      payload: {
        data: {
          contextFactor1: "",
          contextFactor2: "",
          contextFactor3: "",
          stressFactor1: "",
          stressFactor2: "",
          stressFactor3: "",
          resourceAnalysis1: "",
          resourceAnalysis2: "",
          disorderPattern1: "",
          disorderPattern2: "",
          interpersonalPattern1: "",
          interpersonalPattern2: "",
          interpersonalPattern3: "",
          problemSolvingPattern: "",
          meaningAttribution: "",
          symptomAsReaction: "",
          jointProblemDef1: "",
          jointProblemDef2: ""
        },
        stepName: "Systemanalyse"
      },
    });
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  return (
    <>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1 }}>
          <Typography
            sx={{
              ml: 0,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}>
            Hinweis
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 8, xl: 8 }} >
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
            }}>
            Bitte wählen Sie die psychodiagnostische Untersuchung aus, die Ihnen Ihre Behandler:in zur Bearbeitung vorgeschlagen hat. Mit einem Klick auf den entsprechenden Button, können Sie die jeweilige Untersuchung bearbeiten.
            <br />
            <br />
            Bitte achten Sie darauf alle notwendigen Angaben zu machen und die psychodiagnostische Untersuchung vollständig zu bearbeiten.
          </Typography>
        </Grid>
      </Grid>
      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1 }}>
          <Typography
            sx={{
              mt: 5,
              mb: 0,
              ml: 0,
              fontWeight: 700,
              fontSize: 20,
              lineHeight: 1.6,
              color: "#363F4A",
              fontFamily: "Metropolis",
              fontStyle: "normal",
            }}>
            Optionen
          </Typography>
        </Grid>
      </Grid>

      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
          <OptionCard
            title="Ressourcendiagnostik"
            icon={<ResourceDiagnosticsIcon />}
            onClick={handleResourceDiagnostics}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
          <OptionCard
            title="Soziale Netzwerkdiagnostik"
            icon={<SocialNetworkDiagnosticsIcon />}
            onClick={handleSocialNetworkDiagnostics}
          />
        </Grid>
      </Grid>

      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
          <OptionCard
            title="Biographische Lebenslinie"
            icon={<BiographicalTimelineIcon />}
            onClick={handleBiographicalLifeline}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
          <OptionCard
            title="SPORL-Analyse"
            icon={<SPORLAnalysisIcon />}
            onClick={handleSPORLAnalysis}
          />
        </Grid>
      </Grid>

      <Grid container>
        <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1, mt: 4 }}>
          <OptionCard
            title="Systemanalyse"
            icon={<SystemAnalysisIcon />}
            onClick={handleSystemAnalysis}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default Options;

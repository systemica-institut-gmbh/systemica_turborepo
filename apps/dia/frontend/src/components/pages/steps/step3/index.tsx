import { StepsContext } from "@context/steps.context";
import { Grid, Typography } from "@mui/material";
import { useContext } from "react";

const Step3 = () => {
  const { state } = useContext(StepsContext);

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
            Abschluss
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
            Vielen Dank für die Bearbeitung des psychotherapeutischen Befundes{" "}
            {state?.stepName}. Ihre Behandler:in erhält Ihre Angaben
            verschlüsselt und in bereits ausgewerteter Form.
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
            Bitte stellen Sie ihrer Behandler:in das von Ihnen gewählte Passwort
            zur Verfügung, damit Ihr psychotherapeutischer Befund{" "}
            {state?.stepName} entschlüsselt werden kann.
          </Typography>
        </Grid>
      </Grid>
    </>
  );
};
export default Step3;

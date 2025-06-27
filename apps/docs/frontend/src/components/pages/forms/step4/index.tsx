import { FormContext } from "@context/forms.context";
import { Grid, Typography } from "@mui/material";
import React, { useContext } from "react";
import { useFormContext } from "react-hook-form";
import TextField from "@ui-mui/textField";
import { themeColors } from "@constants/colorCodes";
import { ControlledValues } from "@app-types/forms";

const Step4 = () => {
  const { state, dispatch } = useContext(FormContext);
  const {
    register,
    setValue,
    formState: { errors },
  } = useFormContext();

  return (
    <Grid container>
      <Grid size={{ xs: 12 }} sx={{ pl: 1, pr: 1 }}>
        <Typography
          className="pedding-0"
          sx={{
            mt: 5,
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
      <Grid size={{ xs: 12 }} sx={{ pl: 1, pr: 1 }}>
        <Typography
          className="pedding-0"
          sx={{
            mt: 4,
            fontWeight: 400,
            fontSize: 18,
            lineHeight: 1.6,
            color: "#6F7680",
            fontFamily: "Inter",
            fontStyle: "normal",
          }}>
          {state?.step1 === 2 || state?.step1 === 4 || state?.step1 === 5 || state?.step1 === 9 || state?.step1 === 10 || state?.step1 === 11
            ? "Du hast dein Dokument erfolgreich erstellt und es wurde unserem Team zur Überprüfung weitergeleitet. Du erhältst baldmöglichst das Ergebnis der Überprüfung und nach der Freigabe durch uns das angeforderte Dokument."
            : state?.step1 === 6
              ? "Die Ausfallhonorarrechnung wurde erstellt und wird im nächsten Schritt an die Patient:in übermittelt. Zusätzlich kannst du eine Emailadresse angeben, damit wir dir die Ausfallhonorarrechnung ebenfalls zusenden."
              : state?.step1 === 7
                ? "Der Auslagenerstattungsbeleg wurde erstellt und wird im nächsten Schritt an uns übermittelt. Zusätzlich kannst du eine Emailadresse angeben, damit wir dir den Auslagenerstattungsbeleg ebenfalls zusenden."
                : "Dein Formular steht nun zum Download bereit. Zusätzlich kannst du eine Emailadresse angeben. Dann senden wir es dir zusätzlich zu."}
        </Typography>
      </Grid>
      <Grid size={{ xs: 12 }} sx={{ pl: 1, pr: 1 }}>
        <Typography
          className="pedding-0"
          sx={{
            mt: 4,
            fontWeight: 700,
            fontSize: 20,
            lineHeight: 1.6,
            color: "#363F4A",
            fontFamily: "Metropolis",
            fontStyle: "normal",
          }}>
          Kontaktdaten
        </Typography>
      </Grid>
      <Grid size={{ xs: 12, sm: 12, md: 6, xl: 6 }} sx={{ pl: 1, pr: 1 }}>
        <TextField
          className="pedding-0"
          sx={{ pl: 1, pr: 1, mt: 4 }}
          type="email"
          focusColor={themeColors.PrimaryColor}
          label="Emailadresse"
          variant="outlined"
          errorObject={errors?.emailAddress}
          {...register("emailAddress", {
            required: state?.step1 === 2 || state?.step1 === 4 || state?.step1 === 5 || state?.step1 === 9 || state?.step1 === 10 || state?.step1 === 11 || state?.step1 === 13 ? "Dieses Feld ist ein Pflichtfeld" : false,
            pattern: {
              value:
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
              message: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
            },
            maxLength: 50,
          })}
          onChange={(e) => {
            setValue("emailAddress", e?.target?.value, {
              shouldValidate: true
            })
            dispatch({
              type: "CONTROLLED_VALUES",
              payload: {
                controlledValues: {
                  ...state?.controlledValues,
                  emailAddress: e?.target?.value,
                } as ControlledValues,
              },
            });
          }}
        />
      </Grid>
    </Grid>
  );
};

export default Step4;